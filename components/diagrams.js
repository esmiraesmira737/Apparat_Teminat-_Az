window.DIAGRAMS = {
  renderVonNeumann(container, onSelect) {
    container.innerHTML = `
      <svg viewBox="0 0 640 310" role="img" aria-label="Con fon Neyman arxitekturasının interaktiv blok sxemi">
        <defs>
          <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
          </marker>
          <marker id="arrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
          </marker>
        </defs>

        <!-- CPU Outer Box -->
        <rect x="200" y="16" width="240" height="106" rx="12" fill="rgba(37,99,235,0.07)" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4" />
        <text x="320" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">MƏRKƏZİ PROSESSOR (CPU)</text>

        <!-- CU Node -->
        <g class="svg-node" data-node="cu">
          <rect x="215" y="46" width="98" height="62" rx="9" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.5" />
          <text x="264" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">CU</text>
          <text x="264" y="90" text-anchor="middle" font-size="10" fill="#dbeafe">İdarəetmə</text>
        </g>

        <!-- ALU Node -->
        <g class="svg-node" data-node="alu">
          <rect x="327" y="46" width="98" height="62" rx="9" fill="#0284c7" stroke="#0369a1" stroke-width="1.5" />
          <text x="376" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">ALU</text>
          <text x="376" y="90" text-anchor="middle" font-size="10" fill="#e0f2fe">Hesab-məntiq</text>
        </g>

        <!-- Internal Memory -->
        <g class="svg-node" data-node="internalMem">
          <rect x="220" y="154" width="200" height="58" rx="10" fill="#0f766e" stroke="#115e59" stroke-width="1.5" />
          <text x="320" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Daxili Yaddaş</text>
          <text x="320" y="197" text-anchor="middle" font-size="10" fill="#ccfbf1">RAM, ROM, Keş</text>
        </g>

        <!-- External Memory -->
        <g class="svg-node" data-node="externalMem">
          <rect x="220" y="242" width="200" height="52" rx="10" fill="#475569" stroke="#334155" stroke-width="1.5" />
          <text x="320" y="265" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Xarici Yaddaş</text>
          <text x="320" y="281" text-anchor="middle" font-size="10" fill="#e2e8f0">HDD, SSD, Optik disklər</text>
        </g>

        <!-- Input -->
        <g class="svg-node" data-node="input">
          <rect x="16" y="154" width="142" height="58" rx="10" fill="#16a34a" stroke="#15803d" stroke-width="1.5" />
          <text x="87" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Daxiletmə</text>
          <text x="87" y="197" text-anchor="middle" font-size="10" fill="#dcfce7">Klaviatura, Siçan, Skaner</text>
        </g>

        <!-- Output -->
        <g class="svg-node" data-node="output">
          <rect x="482" y="154" width="142" height="58" rx="10" fill="#d97706" stroke="#b45309" stroke-width="1.5" />
          <text x="553" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Xaricetmə</text>
          <text x="553" y="197" text-anchor="middle" font-size="10" fill="#fef3c7">Monitor, Printer, Plotter</text>
        </g>

        <!-- Arrows -->
        <line x1="158" y1="183" x2="215" y2="183" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowBlue)" />
        <line x1="420" y1="183" x2="477" y2="183" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowBlue)" />
        <line x1="264" y1="108" x2="264" y2="149" stroke="#d97706" stroke-width="2" marker-end="url(#arrowAmber)" marker-start="url(#arrowAmber)" />
        <line x1="376" y1="108" x2="376" y2="149" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowBlue)" marker-start="url(#arrowBlue)" />
        <line x1="320" y1="212" x2="320" y2="237" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowBlue)" marker-start="url(#arrowBlue)" />
        <line x1="313" y1="77" x2="327" y2="77" stroke="#d97706" stroke-width="2" />
      </svg>
    `;

    const nodes = container.querySelectorAll(".svg-node");
    nodes.forEach((node) => {
      node.addEventListener("click", () => {
        nodes.forEach((n) => n.classList.remove("selected"));
        node.classList.add("selected");
        onSelect(node.dataset.node);
      });
    });
  },

  renderMotherboard(container, onSelect) {
    container.innerHTML = `
      <svg viewBox="0 0 600 390" role="img" aria-label="Ana plata interaktiv sxemi">
        <!-- PCB Base -->
        <g class="svg-node" data-part="board">
          <rect x="14" y="14" width="572" height="362" rx="14" fill="#1e293b" stroke="#334155" stroke-width="2" />
          <text x="30" y="38" font-size="11" font-weight="700" fill="#94a3b8">ANA PLATA (ATX FORM-FAKTOR)</text>
        </g>

        <!-- Rear I/O Ports -->
        <g class="svg-node" data-part="ports">
          <rect x="28" y="54" width="68" height="175" rx="8" fill="#475569" stroke="#94a3b8" stroke-width="1.5" />
          <text x="62" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff" transform="rotate(-90 62 128)">ARXA PORTLAR</text>
          <text x="62" y="150" text-anchor="middle" font-size="9" fill="#e2e8f0" transform="rotate(-90 62 150)">USB • HDMI • LAN</text>
        </g>

        <!-- CPU Socket -->
        <g class="svg-node" data-part="cpu">
          <rect x="145" y="58" width="140" height="118" rx="10" fill="#2563eb" stroke="#60a5fa" stroke-width="2" />
          <rect x="172" y="82" width="86" height="66" rx="6" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1" />
          <text x="215" y="113" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">CPU SOKET</text>
          <text x="215" y="130" text-anchor="middle" font-size="9.5" fill="#dbeafe">Prosessor (ALU+CU)</text>
        </g>

        <!-- RAM Slots -->
        <g class="svg-node" data-part="ram">
          <rect x="330" y="54" width="110" height="140" rx="8" fill="#0f766e" stroke="#2dd4bf" stroke-width="1.5" />
          <rect x="342" y="68" width="14" height="112" rx="3" fill="#14b8a6" />
          <rect x="364" y="68" width="14" height="112" rx="3" fill="#14b8a6" />
          <rect x="386" y="68" width="14" height="112" rx="3" fill="#14b8a6" />
          <rect x="408" y="68" width="14" height="112" rx="3" fill="#14b8a6" />
          <text x="385" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5eead4">RAM SLOTLARI (DIMM)</text>
        </g>

        <!-- Northbridge -->
        <g class="svg-node" data-part="northbridge">
          <rect x="172" y="196" width="114" height="58" rx="8" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5" />
          <text x="229" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Şimal Körpüsü</text>
          <text x="229" y="238" text-anchor="middle" font-size="9" fill="#e0f2fe">CPU ↔ RAM ↔ GPU</text>
        </g>

        <!-- Southbridge -->
        <g class="svg-node" data-part="southbridge">
          <rect x="338" y="228" width="122" height="62" rx="8" fill="#7c3aed" stroke="#a78bfa" stroke-width="1.5" />
          <text x="399" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Cənub Körpüsü</text>
          <text x="399" y="272" text-anchor="middle" font-size="9" fill="#ede9fe">SATA • USB • BIOS</text>
        </g>

        <!-- PCIe Slots -->
        <g class="svg-node" data-part="pcie">
          <rect x="112" y="276" width="196" height="80" rx="8" fill="#334155" stroke="#64748b" stroke-width="1.5" />
          <rect x="124" y="288" width="172" height="16" rx="3" fill="#f59e0b" />
          <rect x="124" y="312" width="110" height="12" rx="3" fill="#94a3b8" />
          <rect x="124" y="332" width="172" height="14" rx="3" fill="#f59e0b" />
          <text x="210" y="269" text-anchor="middle" font-size="10" font-weight="700" fill="#fbbf24">PCIe / PCI SLOTLARI (GPU, NIC)</text>
        </g>

        <!-- BIOS & CMOS -->
        <g class="svg-node" data-part="bios">
          <circle cx="514" cy="252" r="28" fill="#cbd5e1" stroke="#f8fafc" stroke-width="2" />
          <text x="514" y="255" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">CMOS</text>
          <rect x="486" y="302" width="58" height="30" rx="5" fill="#dc2626" stroke="#f87171" stroke-width="1.5" />
          <text x="515" y="321" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">BIOS</text>
        </g>

        <!-- Bus lines -->
        <line x1="285" y1="118" x2="330" y2="118" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3" />
        <line x1="229" y1="176" x2="229" y2="196" stroke="#38bdf8" stroke-width="2" />
        <line x1="286" y1="225" x2="338" y2="255" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4 3" />
      </svg>
    `;

    const nodes = container.querySelectorAll(".svg-node");
    nodes.forEach((node) => {
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        nodes.forEach((n) => n.classList.remove("selected"));
        node.classList.add("selected");
        onSelect(node.dataset.part);
      });
    });
  },

  renderMemoryPyramid(container, onSelect) {
    container.innerHTML = `
      <svg viewBox="0 0 380 265" role="img" aria-label="Yaddaş iyerarxiyası piramidası">
        <text x="12" y="26" font-size="10" font-weight="700" fill="#16a34a">Sürət artır ↑</text>
        <text x="12" y="246" font-size="10" font-weight="700" fill="#2563eb">Həcm artır ↓</text>

        <g class="svg-node" data-tier="registr">
          <polygon points="195,18 232,58 158,58" fill="#dc2626" stroke="#991b1b" stroke-width="1.5" />
          <text x="195" y="49" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Registr</text>
        </g>

        <g class="svg-node" data-tier="cache">
          <polygon points="154,64 236,64 264,104 126,104" fill="#d97706" stroke="#b45309" stroke-width="1.5" />
          <text x="195" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Keş (L1, L2, L3)</text>
        </g>

        <g class="svg-node" data-tier="ram">
          <polygon points="122,110 268,110 296,150 94,150" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.5" />
          <text x="195" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">RAM (Əməli yaddaş)</text>
        </g>

        <g class="svg-node" data-tier="rom">
          <polygon points="90,156 300,156 328,196 62,196" fill="#0f766e" stroke="#115e59" stroke-width="1.5" />
          <text x="195" y="181" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">ROM / CMOS</text>
        </g>

        <g class="svg-node" data-tier="external">
          <polygon points="58,202 332,202 362,246 28,246" fill="#475569" stroke="#334155" stroke-width="1.5" />
          <text x="195" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Xarici Yaddaş (SSD, HDD, Optik)</text>
        </g>
      </svg>
    `;

    const tiers = container.querySelectorAll(".svg-node");
    tiers.forEach((tier) => {
      tier.addEventListener("click", () => {
        tiers.forEach((t) => t.classList.remove("selected"));
        tier.classList.add("selected");
        onSelect(tier.dataset.tier);
      });
    });
  }
};
