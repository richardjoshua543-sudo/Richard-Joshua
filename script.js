/**
 * Richard Joshua Ojone — Interactive CAD Studio, Panoramic Hero & Dual-Theme Portfolio Logic
 */

// 1. MULTI-ANGLE CAD STUDIO DATASET (All 17 Workspace Renders + Proteus Schematic Mapped)
const CAD_ASSEMBLIES = {
  valve: {
    title: "INDUSTRIAL FLANGED GLOBE VALVE ASSEMBLY",
    software: "SOLIDWORKS // FLUID CONTROL & SECTION ANALYSIS",
    views: [
      {
        btnLabel: "Section Cutaway",
        viewLabel: "Half-Section Cutaway (Internal Plug, Stem & Seat)",
        src: "Screenshot 2026-11-25 120526.png",
        notes:
          "Blue section-plane cutaway revealing internal fluid passage, valve disc/plug sealing seat, gland packing followers, and bolted bonnet flange geometry."
      },
      {
        btnLabel: "Isometric Shaded",
        viewLabel: "3D Isometric Photorealistic Bronze & Steel Render",
        src: "Screenshot 2026-11-25 120312.png",
        notes:
          "Full exterior SolidWorks assembly of the flanged globe valve showing cast bronze body, bolted bonnet studs, rising threaded stem, and 4-spoke handwheel."
      },
      {
        btnLabel: "Front Elevation",
        viewLabel: "Orthographic Front Elevation View",
        src: "Screenshot 2026-11-25 120602.png",
        notes:
          "Precision orthographic side/front projection checking flange parallelism, bonnet stud alignment, and vertical stem travel stroke."
      }
    ]
  },

  jack: {
    title: "CAR JACK ASSEMBLY",
    software: "SOLIDWORKS // KINEMATIC LINKAGE & POWER SCREW",
    views: [
      {
        btnLabel: "Isometric Assembly",
        viewLabel: "Isometric Shaded Render with Floor Reflection",
        src: "Screenshot 2026-11-25 120712.png",
        notes:
          "Four-bar symmetric car jack linkage actuated by a central acme lead screw, trunnion blocks (red), and swiveling load saddle (green)."
      },
      {
        btnLabel: "Side Elevation",
        viewLabel: "Orthographic Side Kinematics View",
        src: "Screenshot 2026-11-25 120730.png",
        notes:
          "Side profile illustrating mechanical advantage geometry, acme thread pitch engagement, and pinned linkage fastener joints."
      },
      {
        btnLabel: "Axial End View",
        viewLabel: "Orthographic End Cross-Alignment View",
        src: "Screenshot 2026-11-25 120746.png",
        notes:
          "Axial alignment inspection verifying twin parallel linkage arms, bolt/nut clearances, and saddle concentricity."
      }
    ]
  },

  clamp: {
    title: "OVER-CENTER VERTICAL TOGGLE CLAMP MECHANISM",
    software: "SOLIDWORKS // JIG & FIXTURE WORKHOLDING CAD",
    views: [
      {
        btnLabel: "Shaded Render",
        viewLabel: "Isometric Shaded Workholding Assembly",
        src: "Screenshot 2026-11-25 120932.png",
        notes:
          "Quick-action vertical toggle clamp featuring ergonomic polymer handle grip, pivot link multipliers, flanged mounting base, and adjustable threaded spindle foot."
      },
      {
        btnLabel: "Hidden-Line Removed (HLR)",
        viewLabel: "Technical Drawing Line-Art (HLR Mode)",
        src: "Screenshot 2026-11-25 120947.png",
        notes:
          "Clean monochrome engineering contour view suitable for technical manuals, patent illustrations, and assembly work instructions."
      },
      {
        btnLabel: "Wireframe / X-Ray",
        viewLabel: "Hidden-Lines-Visible (HLV) Internal Pivot Inspection",
        src: "Screenshot 2026-11-25 120955.png",
        notes:
          "Transparent dashed-line X-ray view verifying internal pin engagements, thread depth, and link clearance envelopes."
      }
    ]
  },

  robotarm: {
    title: "MULTI-AXIS ARTICULATED ROBOTIC MANIPULATOR ARM",
    software: "CATIA V5 // ROBOTICS KINEMATICS & END-EFFECTOR",
    views: [
      {
        btnLabel: "Shaded Metallic Render",
        viewLabel: "Studio Shaded Multi-DOF Manipulator Assembly",
        src: "Robot arm.jpg",
        notes:
          "Articulated industrial robot arm with bolted turret base, twin-arm shoulder link, rear counterweight motor housing, and parallel jaw gripper."
      },
      {
        btnLabel: "CATIA B-Rep Wireframe",
        viewLabel: "CATIA V5 Shaded-with-Edges Engineering Viewport",
        src: "Screenshot 2026-11-25 121324.png",
        notes:
          "Direct CATIA V5 engineering viewport displaying surface boundary topology, bolted bearing caps, and reference datum planes."
      }
    ]
  },

  roboticsfleet: {
    title: "AUTONOMOUS ROBOTICS FLEET (ROVER, PROTEUS HIL, QUADRUPED & UAV)",
    software: "SOLIDWORKS, CATIA V5 & PROTEUS // AUTONOMOUS SYSTEMS",
    views: [
      {
        btnLabel: "Autonomous Vehicle CAD",
        viewLabel: "Scale Autonomous Rover (Ultrasonic + IR + Pressure Fusion)",
        src: "Autonomous Vehicle.JPG",
        notes:
          "Mechatronics Capstone chassis with transparent twin-deck acrylic plates, 4WD yellow-rim off-road wheels, front HC-SR04 ultrasonic module, and downward LM393 IR lane sensors."
      },
      {
        btnLabel: "Proteus Circuit (proteus.png)",
        viewLabel: "Proteus HIL Schematic (Arduino Uno + L298N + MPX4115 + IR + Ultrasonic)",
        src: "proteus.png",
        notes:
          "Full Proteus circuit schematic connecting ATmega328P (ARD1), L298N Motor Driver, HC-SR04 Ultrasonic, Dual IR Obstacle/Lane Sensors, MPX4115 TPMS Sensor, Buzzer, and 16x2 LCD."
      },
      {
        btnLabel: "Quadruped 'Dorian'",
        viewLabel: "4-Legged Servo Walking Robot Platform",
        src: "Dorian.jpg",
        notes:
          "Quadruped walking mechanism featuring 4 articulated leg linkages, servo motor brackets, central electronics bay, and spherical foot contacts."
      },
      {
        btnLabel: "Quadcopter UAV",
        viewLabel: "4-Rotor Unmanned Aerial Vehicle Airframe",
        src: "D rone.jpg",
        notes:
          "Octagonal central avionics hull with four swept motor arms and two-blade rotor assemblies for aerial robotics applications."
      }
    ]
  },

  industrial: {
    title: "INDUSTRIAL PROCESS PLANT, HINGED SADDLE BRACKET & STRUCTURES",
    software: "CATIA V5 // PLANT PIPING, STRUCTURAL & MECHANICAL DESIGN",
    views: [
      {
        btnLabel: "Dual-Tower Tank Skid",
        viewLabel: "Industrial Pressure Vessel, Piping & Mezzanine Platform",
        src: "Screenshot 2026-11-25 121524.png",
        notes:
          "Horizontal primary storage vessel supporting a grated mezzanine deck, twin vertical process columns, blue interconnecting manifolds, shutoff valve, and access stairway."
      },
      {
        btnLabel: "Hinged Saddle Bracket",
        viewLabel: "Lightweight Ribbed Hinged Saddle Bracket & Clevis Fitting",
        src: "Screenshot 2026-11-25 121553.png",
        notes:
          "High-stiffness hinged saddle bracket featuring weight-saving triangular truss pockets, precision pivot bore, filleted clevis lugs, and curved saddle flange."
      },
      {
        btnLabel: "Elevated Walkway",
        viewLabel: "Multi-Flight Industrial Access Staircase & Catwalk",
        src: "Screenshot 2026-11-25 121627.png",
        notes:
          "Structural steel U-shaped elevated inspection catwalk with dual switchback staircases, intermediate landings, and safety handrails."
      },
      {
        btnLabel: "Canopy Deck Concept",
        viewLabel: "3D Architectural Canopy & Lounger Deck Assembly",
        src: "Screenshot 2026-11-25 121648.png",
        notes:
          "Vaulted tubular arch canopy structure integrated with stepped platform, twin reclined loungers, and vertical access ladder."
      }
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. DUAL-THEME TOGGLE (DARK DEFAULT + LIGHT MODE)
  // =========================================================================
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");

  const savedTheme = localStorage.getItem("rjo_portfolio_theme") || "dark";
  setTheme(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    setTheme(next);
  });

  function setTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("rjo_portfolio_theme", theme);
    if (themeLabel) {
      themeLabel.textContent = theme.toUpperCase();
    }
  }

  // =========================================================================
  // 2. AUTONOMOUS VEHICLE CARD: 3D CAD / PROTEUS SCHEMATIC SWITCHER
  // =========================================================================
  const avViewPills = document.querySelectorAll(".av-view-pill");
  const avCardImg = document.getElementById("avCardImg");
  const avCardLightboxBtn = document.getElementById("avCardLightboxBtn");

  avViewPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      avViewPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      const newSrc = pill.getAttribute("data-img");
      const newCaption = pill.getAttribute("data-caption");

      avCardImg.style.opacity = "0.25";
      setTimeout(() => {
        avCardImg.src = newSrc;
        if (avCardLightboxBtn) {
          avCardLightboxBtn.setAttribute("data-src", newSrc);
          avCardLightboxBtn.setAttribute("data-caption", newCaption);
        }
        avCardImg.style.opacity = "1";
      }, 130);
    });
  });

  // =========================================================================
  // 3. INTERACTIVE MULTI-ANGLE 3D CAD STUDIO
  // =========================================================================
  const assemblyTabs = document.querySelectorAll(".assembly-tab");
  const cadActiveTitle = document.getElementById("cadActiveTitle");
  const cadActiveSoftware = document.getElementById("cadActiveSoftware");
  const cadViewModeButtons = document.getElementById("cadViewModeButtons");
  const cadStageImage = document.getElementById("cadStageImage");
  const cadStageZoomBtn = document.getElementById("cadStageZoomBtn");
  const cadActiveViewLabel = document.getElementById("cadActiveViewLabel");
  const cadActiveNotes = document.getElementById("cadActiveNotes");

  function loadAssembly(assemblyKey, viewIndex = 0) {
    const assembly = CAD_ASSEMBLIES[assemblyKey];
    if (!assembly) return;

    cadActiveTitle.textContent = assembly.title;
    cadActiveSoftware.textContent = assembly.software;

    // Render view mode buttons
    cadViewModeButtons.innerHTML = "";
    assembly.views.forEach((viewObj, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "view-mode-btn" + (idx === viewIndex ? " active" : "");
      btn.textContent = viewObj.btnLabel;
      btn.addEventListener("click", () => selectView(assemblyKey, idx));
      cadViewModeButtons.appendChild(btn);
    });

    selectView(assemblyKey, viewIndex);
  }

  function selectView(assemblyKey, viewIndex) {
    const assembly = CAD_ASSEMBLIES[assemblyKey];
    const viewObj = assembly.views[viewIndex];
    if (!viewObj) return;

    const btns = cadViewModeButtons.querySelectorAll(".view-mode-btn");
    btns.forEach((b, i) => {
      b.classList.toggle("active", i === viewIndex);
    });

    cadStageImage.style.opacity = "0.2";
    setTimeout(() => {
      cadStageImage.src = viewObj.src;
      cadStageImage.alt = `${assembly.title} - ${viewObj.viewLabel}`;
      cadActiveViewLabel.textContent = viewObj.viewLabel;
      cadActiveNotes.textContent = viewObj.notes;

      cadStageZoomBtn.setAttribute("data-src", viewObj.src);
      cadStageZoomBtn.setAttribute(
        "data-caption",
        `${assembly.title} — ${viewObj.viewLabel}: ${viewObj.notes}`
      );
      cadStageImage.style.opacity = "1";
    }, 120);
  }

  assemblyTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      assemblyTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const key = tab.getAttribute("data-assembly");
      loadAssembly(key, 0);
    });
  });

  loadAssembly("valve", 0);

  // =========================================================================
  // 4. LIGHTBOX, FIRMWARE CODE MODAL & RESUME PDF MODAL
  // =========================================================================
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");

  document.querySelectorAll(".open-lightbox").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const src = trigger.getAttribute("data-src");
      const caption = trigger.getAttribute("data-caption") || "CAD Inspection Viewport";
      lightboxImg.src = src;
      lightboxCaption.textContent = caption;
      lightboxModal.classList.add("open");
      lightboxModal.setAttribute("aria-hidden", "false");
    });
  });

  function closeLightbox() {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
  }

  closeLightboxBtn.addEventListener("click", closeLightbox);
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Autonomous Vehicle Firmware Code Modal (FinalProjectCodewithTpms.ino)
  const codeModal = document.getElementById("codeModal");
  const openCodeModalBtn = document.getElementById("openCodeModalBtn");
  const closeCodeModalBtn = document.getElementById("closeCodeModalBtn");
  const copyFirmwareBtn = document.getElementById("copyFirmwareBtn");
  const firmwareSourceCode = document.getElementById("firmwareSourceCode");

  function openCodeModal() {
    codeModal.classList.add("open");
    codeModal.setAttribute("aria-hidden", "false");
  }

  function closeCodeModal() {
    codeModal.classList.remove("open");
    codeModal.setAttribute("aria-hidden", "true");
  }

  if (openCodeModalBtn) openCodeModalBtn.addEventListener("click", openCodeModal);
  if (closeCodeModalBtn) closeCodeModalBtn.addEventListener("click", closeCodeModal);
  if (codeModal) {
    codeModal.addEventListener("click", (e) => {
      if (e.target === codeModal) closeCodeModal();
    });
  }

  if (copyFirmwareBtn && firmwareSourceCode) {
    copyFirmwareBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(firmwareSourceCode.textContent).then(() => {
        copyFirmwareBtn.textContent = "[ COPIED! ]";
        setTimeout(() => {
          copyFirmwareBtn.textContent = "[ COPY CODE ]";
        }, 1800);
      });
    });
  }

  // Resume Modal
  const resumeModal = document.getElementById("resumeModal");
  const openResumeBtn = document.getElementById("openResumeModalBtn");
  const openResumeBtnNav = document.getElementById("openResumeModalBtnNav");
  const openResumeBtnFooter = document.getElementById("openResumeModalBtnFooter");
  const closeResumeBtn = document.getElementById("closeResumeBtn");

  function openResume() {
    resumeModal.classList.add("open");
    resumeModal.setAttribute("aria-hidden", "false");
  }

  function closeResume() {
    resumeModal.classList.remove("open");
    resumeModal.setAttribute("aria-hidden", "true");
  }

  if (openResumeBtn) openResumeBtn.addEventListener("click", openResume);
  if (openResumeBtnNav) openResumeBtnNav.addEventListener("click", openResume);
  if (openResumeBtnFooter) openResumeBtnFooter.addEventListener("click", openResume);
  if (closeResumeBtn) closeResumeBtn.addEventListener("click", closeResume);

  resumeModal.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeResume();
  });

  // Certificate PDF Viewer Modal
  const certModal = document.getElementById("certModal");
  const certModalTitle = document.getElementById("certModalTitle");
  const certIframe = document.getElementById("certIframe");
  const certOpenNewTabBtn = document.getElementById("certOpenNewTabBtn");
  const certDownloadBtn = document.getElementById("certDownloadBtn");
  const closeCertBtn = document.getElementById("closeCertBtn");

  document.querySelectorAll(".open-cert").forEach((card) => {
    card.addEventListener("click", () => {
      const pdfPath = card.getAttribute("data-pdf");
      const title = card.getAttribute("data-title") || "Certificate Viewer";
      const encodedPath = encodeURI(pdfPath);

      certModalTitle.textContent = title;
      certIframe.src = encodedPath;
      certOpenNewTabBtn.href = encodedPath;
      certDownloadBtn.href = encodedPath;

      certModal.classList.add("open");
      certModal.setAttribute("aria-hidden", "false");
    });
  });

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove("open");
    certModal.setAttribute("aria-hidden", "true");
    if (certIframe) certIframe.src = "";
  }

  if (closeCertBtn) closeCertBtn.addEventListener("click", closeCertModal);
  if (certModal) {
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) closeCertModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeCodeModal();
      closeResume();
      closeCertModal();
    }
  });
});
