#include <LiquidCrystal.h>

// Initialize LCD using our non-conflicting pins
// RS, E, D4, D5, D6, D7
LiquidCrystal lcd(A1, A2, A3, A4, A5, 13);

// Pin Definitions
const int leftIR = 2;
const int rightIR = 3;
const int trigPin = 4;
const int echoPin = 7;
const int buzzer = 12;
const int tpmsPin = A0;

// L298N Motor Pins
const int ENA = 5;
const int ENB = 6;
const int IN1 = 8;
const int IN2 = 9;
const int IN3 = 10;
const int IN4 = 11;

// Thresholds
const float LOW_PRESSURE_THRESHOLD = 15.0; // Adjusted for Proteus MPX4115 limits
const int STOP_DISTANCE = 18;               // Smart braking distance in cm

void setup() {
  // Sensor & Alarm Pins
  pinMode(leftIR, INPUT);
  pinMode(rightIR, INPUT);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzer, OUTPUT);

  // Motor Pins
  pinMode(ENA, OUTPUT);
  pinMode(ENB, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT);
  pinMode(IN4, OUTPUT);

  lcd.begin(16, 2);
  lcd.print("System Initializing");
  delay(1500);
  lcd.clear();
}

void loop() {
  // 1. --- SMART BRAKING (ULTRASONIC) LOGIC ---
  long duration;
  int distance;
  
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  duration = pulseIn(echoPin, HIGH);
  distance = duration * 0.034 / 2; // Calculate distance in cm

  // 2. --- TPMS LOGIC ---
  int rawAnalog = analogRead(tpmsPin);
  float voltage = rawAnalog * (5.0 / 1023.0);
  float pressureKPA = ((voltage / 5.0) + 0.095) / 0.009;
  float pressurePSI = pressureKPA * 0.145038;

  // 3. --- VEHICLE MOVEMENT & LANE FOLLOWING LOGIC ---
  int leftState = digitalRead(leftIR);
  int rightState = digitalRead(rightIR);

  // Check for obstacle first (Smart Braking takes priority)
  if (distance > 0 && distance <= STOP_DISTANCE) {
    stopVehicle();
    digitalWrite(buzzer, HIGH); // Sound the alarm
    
    lcd.setCursor(0, 0);
    lcd.print("Brake! Obj: ");
    lcd.print(distance);
    lcd.print("cm ");
  } 
  else {
    digitalWrite(buzzer, LOW); // Turn off alarm
    
    // Lane tracking movement
    if (leftState == LOW && rightState == LOW) {
      moveForward();
    } else if (leftState == HIGH && rightState == LOW) {
      turnLeft();
    } else if (leftState == LOW && rightState == HIGH) {
      turnRight();
    } else {
      stopVehicle(); // Both sensors off track or detecting a stop line
    }

    // Display TPMS data on line 1 if not braking
    lcd.setCursor(0, 0);
    lcd.print("Pres: ");
    lcd.print(pressurePSI, 1);
    lcd.print(" PSI   ");
  }

  // Display TPMS Status on line 2 consistently
  lcd.setCursor(0, 1);
  if (pressurePSI < LOW_PRESSURE_THRESHOLD) {
    lcd.print("TPMS: LOW!      ");
  } else {
    lcd.print("TPMS: NORMAL    ");
  }

  delay(100); // Responsive loop rate
}

// --- Motor Control Helper Functions ---
void moveForward() {
  analogWrite(ENA, 150); // Set speed (0-255)
  analogWrite(ENB, 150);
  digitalWrite(IN1, HIGH);   digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH);   digitalWrite(IN4, LOW);
}

void turnLeft() {
  analogWrite(ENA, 120);
  analogWrite(ENB, 120);
  digitalWrite(IN1, LOW);    digitalWrite(IN2, HIGH); // Reverse left wheel
  digitalWrite(IN3, HIGH);   digitalWrite(IN4, LOW);  // Forward right wheel
}

void turnRight() {
  analogWrite(ENA, 120);
  analogWrite(ENB, 120);
  digitalWrite(IN1, HIGH);   digitalWrite(IN2, LOW);  // Forward left wheel
  digitalWrite(IN3, LOW);    digitalWrite(IN4, HIGH); // Reverse right wheel
}

void stopVehicle() {
  digitalWrite(IN1, LOW);    digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);    digitalWrite(IN4, LOW);
}