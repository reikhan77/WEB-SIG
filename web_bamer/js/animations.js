(function () {
  "use strict";

  // =========================================================================
  // 1. HERO SILHOUETTE ANIMATION (#heroSilhouetteCanvas)
  // =========================================================================
  var heroCanvas = document.getElementById("heroSilhouetteCanvas");
  var heroStageText = document.getElementById("heroStageText");

  if (heroCanvas && heroCanvas.getContext) {
    var hCtx = heroCanvas.getContext("2d");
    var HW = 1280;
    var HH = 640;

    var HERO_STAGES = [
      { label: "1/6 • Persiapan dari Rumah", duration: 5.5 },
      { label: "2/6 • Tiba di Sawah & Olah Lahan", duration: 5.5 },
      { label: "3/6 • Menanam Bibit Bawang Merah", duration: 5.5 },
      { label: "4/6 • Penyiraman & Penyiangan", duration: 5.5 },
      { label: "5/6 • Pemupukan & Jaga Hama", duration: 5.5 },
      { label: "6/6 • Panen & Jemur Umbi", duration: 6.0 }
    ];

    var hStage = 0;
    var hTime = 0;
    var hLastTs = null;

    var PAL = {
      skyTop: "#0b100d",
      skyMid: "#1e271f",
      skyBot: "#b88938",
      sun: "rgba(231, 185, 97, 0.85)",
      sunGlow: "rgba(231, 185, 97, 0.2)",
      farHill: "rgba(18, 25, 20, 0.5)",
      midHill: "rgba(13, 18, 15, 0.78)",
      fg: "#090d0a",
      water: "rgba(231, 185, 97, 0.48)",
      mist: "rgba(255, 248, 230, 0.35)",
      winGlow: "rgba(231, 185, 97, 0.7)"
    };

    function resizeHero() {
      var rect = heroCanvas.parentElement.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      heroCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
      heroCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    }

    function rRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(x, y, w, h, r);
      } else {
        ctx.rect(x, y, w, h);
      }
      ctx.fill();
    }

    function drawHeroBackdrop(p) {
      var g = hCtx.createLinearGradient(0, 0, 0, HH * 0.82);
      g.addColorStop(0, PAL.skyTop);
      g.addColorStop(0.58, PAL.skyMid);
      g.addColorStop(1, PAL.skyBot);
      hCtx.fillStyle = g;
      hCtx.fillRect(0, 0, HW, HH);

      var sunX = 1020 - p * 45;
      var sunY = 175;
      hCtx.fillStyle = PAL.sunGlow;
      hCtx.beginPath();
      hCtx.arc(sunX, sunY, 88, 0, Math.PI * 2);
      hCtx.fill();
      hCtx.fillStyle = PAL.sun;
      hCtx.beginPath();
      hCtx.arc(sunX, sunY, 48, 0, Math.PI * 2);
      hCtx.fill();

      hCtx.fillStyle = PAL.farHill;
      hCtx.beginPath();
      hCtx.moveTo(0, 440);
      hCtx.quadraticCurveTo(240, 290, 520, 420);
      hCtx.quadraticCurveTo(790, 270, 1080, 420);
      hCtx.quadraticCurveTo(1190, 355, HW, 405);
      hCtx.lineTo(HW, HH);
      hCtx.lineTo(0, HH);
      hCtx.closePath();
      hCtx.fill();

      hCtx.fillStyle = PAL.midHill;
      hCtx.beginPath();
      hCtx.moveTo(0, 470);
      hCtx.quadraticCurveTo(340, 385, 690, 455);
      hCtx.quadraticCurveTo(1010, 395, HW, 460);
      hCtx.lineTo(HW, HH);
      hCtx.lineTo(0, HH);
      hCtx.closePath();
      hCtx.fill();

      hCtx.fillStyle = PAL.fg;
      hCtx.fillRect(0, 530, HW, HH - 530);
    }

    function drawHouseSil(x, y) {
      hCtx.save();
      hCtx.translate(x, y);
      hCtx.fillStyle = PAL.fg;
      hCtx.fillRect(0, 74, 196, 128);
      hCtx.beginPath();
      hCtx.moveTo(-24, 78);
      hCtx.lineTo(98, 0);
      hCtx.lineTo(220, 78);
      hCtx.closePath();
      hCtx.fill();

      hCtx.fillStyle = PAL.winGlow;
      rRect(hCtx, 118, 112, 44, 38, 4);
      hCtx.restore();
    }

    function drawBedenganSil(x, y, w, h) {
      hCtx.fillStyle = PAL.water;
      hCtx.fillRect(x - 14, y + h - 4, w + 28, 4);
      hCtx.fillStyle = PAL.fg;
      rRect(hCtx, x, y, w, h, 14);
    }

    function drawShallotSil(x, y, growth, state) {
      hCtx.save();
      hCtx.translate(x, y);
      hCtx.fillStyle = PAL.fg;
      hCtx.strokeStyle = PAL.fg;
      hCtx.beginPath();
      hCtx.ellipse(0, 0, 9, 8, 0, 0, Math.PI * 2);
      hCtx.fill();

      if (growth > 0.05) {
        var leafH = 16 + growth * 46;
        var droop = state === "harvest" ? 16 : 0;
        hCtx.lineWidth = 4.5;
        hCtx.lineCap = "round";
        [-1, 0, 1].forEach(function (dir) {
          hCtx.beginPath();
          hCtx.moveTo(0, -4);
          hCtx.quadraticCurveTo(
            dir * (8 + droop * 0.5),
            -4 - leafH * 0.6,
            dir * (12 + droop),
            -4 - leafH + droop
          );
          hCtx.stroke();
        });
      }
      hCtx.restore();
    }

    function drawWeedSil(x, y) {
      hCtx.save();
      hCtx.translate(x, y);
      hCtx.strokeStyle = PAL.fg;
      hCtx.lineWidth = 3.5;
      hCtx.lineCap = "round";
      [-9, 0, 9].forEach(function (dx) {
        hCtx.beginPath();
        hCtx.moveTo(0, 0);
        hCtx.lineTo(dx, -17);
        hCtx.stroke();
      });
      hCtx.restore();
    }

    function drawFarmerSil(x, y, opts) {
      var facing = opts.facing || 1;
      var walkPhase = opts.walkPhase || 0;
      var pose = opts.pose || "walk";
      var actionPhase = opts.actionPhase || 0;

      hCtx.save();
      hCtx.translate(x, y);
      hCtx.scale(facing, 1);
      hCtx.fillStyle = PAL.fg;
      hCtx.strokeStyle = PAL.fg;

      var legSwing = pose === "walk" ? Math.sin(walkPhase) * 14 : 0;
      var bendAngle = pose === "bend" ? 0.45 : pose === "hoe" ? Math.sin(actionPhase) * 0.22 + 0.15 : 0;

      hCtx.lineWidth = 11;
      hCtx.lineCap = "round";
      hCtx.beginPath();
      hCtx.moveTo(-7, -38);
      hCtx.lineTo(-7 - legSwing, 2);
      hCtx.stroke();

      hCtx.beginPath();
      hCtx.moveTo(7, -38);
      hCtx.lineTo(7 + legSwing, 2);
      hCtx.stroke();

      hCtx.save();
      hCtx.translate(0, -38);
      hCtx.rotate(bendAngle);

      if (opts.carrySprayer) {
        rRect(hCtx, -24, -50, 18, 38, 6);
      }

      rRect(hCtx, -15, -54, 30, 52, 11);

      hCtx.beginPath();
      hCtx.arc(0, -70, 15, 0, Math.PI * 2);
      hCtx.fill();

      hCtx.beginPath();
      hCtx.moveTo(-32, -78);
      hCtx.lineTo(0, -104);
      hCtx.lineTo(32, -78);
      hCtx.closePath();
      hCtx.fill();

      hCtx.lineWidth = 8.5;
      hCtx.lineCap = "round";

      if (pose === "walk") {
        var armSwing = Math.sin(walkPhase) * 11;
        hCtx.beginPath();
        hCtx.moveTo(7, -42);
        hCtx.lineTo(16 + armSwing, -18);
        hCtx.stroke();

        if (opts.carryHoe) {
          hCtx.save();
          hCtx.translate(0, -49);
          hCtx.rotate(-0.4);
          hCtx.lineWidth = 5;
          hCtx.beginPath();
          hCtx.moveTo(-30, 0);
          hCtx.lineTo(32, 0);
          hCtx.stroke();
          hCtx.fillRect(25, 0, 10, 17);
          hCtx.restore();
        }
        if (opts.carryBasket) {
          rRect(hCtx, 12 + armSwing, -24, 24, 19, 5);
        }
      } else if (pose === "hoe") {
        var swing = Math.sin(actionPhase) * 0.9;
        hCtx.save();
        hCtx.translate(9, -40);
        hCtx.rotate(swing);
        hCtx.beginPath();
        hCtx.moveTo(0, 0);
        hCtx.lineTo(20, 14);
        hCtx.stroke();

        hCtx.lineWidth = 5;
        hCtx.beginPath();
        hCtx.moveTo(10, 3);
        hCtx.lineTo(50, 38);
        hCtx.stroke();
        hCtx.fillRect(46, 34, 14, 10);
        hCtx.restore();
      } else if (pose === "bend") {
        var reach = Math.sin(actionPhase) * 7;
        hCtx.beginPath();
        hCtx.moveTo(9, -40);
        hCtx.lineTo(27, -11 + reach);
        hCtx.stroke();
      } else if (pose === "water") {
        var tilt = Math.sin(actionPhase) * 0.15;
        hCtx.beginPath();
        hCtx.moveTo(9, -40);
        hCtx.lineTo(24, -22);
        hCtx.stroke();

        hCtx.save();
        hCtx.translate(31, -18);
        hCtx.rotate(tilt);
        rRect(hCtx, -13, -11, 26, 20, 4);
        hCtx.lineWidth = 4.5;
        hCtx.beginPath();
        hCtx.moveTo(12, -2);
        hCtx.lineTo(29, -9);
        hCtx.stroke();
        hCtx.restore();
      } else if (pose === "spray") {
        hCtx.beginPath();
        hCtx.moveTo(9, -40);
        hCtx.lineTo(29, -29);
        hCtx.stroke();

        hCtx.lineWidth = 4;
        hCtx.beginPath();
        hCtx.moveTo(27, -29);
        hCtx.lineTo(60, -20);
        hCtx.stroke();
      } else if (pose === "pull") {
        var pullY = Math.abs(Math.sin(actionPhase)) * 11;
        hCtx.beginPath();
        hCtx.moveTo(9, -40);
        hCtx.lineTo(25, -13 - pullY);
        hCtx.stroke();
      }

      hCtx.restore();
      hCtx.restore();
    }

    function renderHeroStage(idx, t) {
      var dur = HERO_STAGES[idx].duration;
      var p = Math.min(1, t / dur);
      drawHeroBackdrop(p);

      if (idx === 0) {
        drawHouseSil(85, 330);
        drawFarmerSil(210 + p * 820, 534, {
          facing: 1,
          walkPhase: t * 9,
          pose: "walk",
          carryHoe: true,
          carryBasket: true
        });
      } else if (idx === 1) {
        drawBedenganSil(190, 488, 900, 46);
        var fx1 = 270 + Math.sin(p * Math.PI) * 440;
        var ap1 = t * 7;
        drawFarmerSil(fx1, 530, { facing: 1, pose: "hoe", actionPhase: ap1 });
        if (Math.sin(ap1) > 0.5) {
          hCtx.fillStyle = PAL.fg;
          hCtx.beginPath();
          hCtx.arc(fx1 + 58, 495 - (Math.sin(ap1) - 0.5) * 32, 4.5, 0, Math.PI * 2);
          hCtx.arc(fx1 + 72, 502 - (Math.sin(ap1) - 0.5) * 20, 3.5, 0, Math.PI * 2);
          hCtx.fill();
        }
      } else if (idx === 2) {
        drawBedenganSil(190, 488, 900, 46);
        var totalBulbs = 11;
        var planted = Math.floor(p * totalBulbs) + 1;
        for (var i = 0; i < totalBulbs; i++) {
          if (i < planted) {
            drawShallotSil(250 + i * 76, 485, Math.max(0, (p - i / totalBulbs) * 0.45), "green");
          }
        }
        drawFarmerSil(230 + Math.min(totalBulbs - 1, p * totalBulbs) * 76, 530, {
          facing: 1,
          pose: "bend",
          actionPhase: t * 6
        });
      } else if (idx === 3) {
        drawBedenganSil(190, 488, 900, 46);
        for (var j = 0; j < 11; j++) {
          drawShallotSil(250 + j * 76, 485, 0.5 + p * 0.2, "green");
        }
        var weeds = [290, 520, 760, 960];
        var fx3 = 220 + p * 760;
        weeds.forEach(function (wx) {
          if (wx > fx3 + 42) drawWeedSil(wx, 488);
        });
        drawFarmerSil(fx3, 530, { facing: 1, pose: "water", actionPhase: t * 6 });

        hCtx.fillStyle = PAL.water;
        for (var d = 0; d < 7; d++) {
          var dy = (t * 48 + d * 12) % 38;
          hCtx.beginPath();
          hCtx.arc(fx3 + 64 + d * 4.5, 468 + dy, 2.8, 0, Math.PI * 2);
          hCtx.fill();
        }
      } else if (idx === 4) {
        drawBedenganSil(190, 488, 900, 46);
        for (var k = 0; k < 11; k++) {
          drawShallotSil(250 + k * 76, 485, 0.88, "green");
        }
        var fx4 = 230 + p * 740;
        drawFarmerSil(fx4, 530, {
          facing: 1,
          pose: "spray",
          carrySprayer: true,
          actionPhase: t * 5
        });
        hCtx.fillStyle = PAL.mist;
        for (var m = 0; m < 5; m++) {
          var mx = fx4 + 70 + m * 12 + Math.sin(t * 10 + m) * 3;
          var my = 470 + Math.cos(t * 8 + m) * 7;
          hCtx.beginPath();
          hCtx.arc(mx, my, 6 + m * 1.6, 0, Math.PI * 2);
          hCtx.fill();
        }
      } else if (idx === 5) {
        drawBedenganSil(190, 488, 900, 46);
        var totalH = 11;
        var harvested = Math.floor(p * 7);
        for (var n = 0; n < totalH; n++) {
          if (n >= harvested) {
            drawShallotSil(250 + n * 76, 485, 1, "harvest");
          }
        }
        for (var b = 0; b < harvested; b++) {
          var bx = 860 + b * 36;
          hCtx.fillStyle = PAL.fg;
          hCtx.beginPath();
          hCtx.arc(bx, 524, 9, 0, Math.PI * 2);
          hCtx.arc(bx + 8, 526, 8, 0, Math.PI * 2);
          hCtx.fill();
          hCtx.strokeStyle = PAL.fg;
          hCtx.lineWidth = 3;
          hCtx.beginPath();
          hCtx.moveTo(bx + 4, 520);
          hCtx.lineTo(bx + 14, 506);
          hCtx.stroke();
        }
        drawFarmerSil(225 + Math.min(6, p * 7) * 76, 530, {
          facing: 1,
          pose: "pull",
          actionPhase: t * 6
        });
      }
    }

    function heroLoop(ts) {
      if (hLastTs === null) hLastTs = ts;
      var dt = Math.min(0.1, (ts - hLastTs) / 1000);
      hLastTs = ts;

      hTime += dt;
      if (hTime >= HERO_STAGES[hStage].duration) {
        hTime = 0;
        hStage = (hStage + 1) % HERO_STAGES.length;
        if (heroStageText) {
          heroStageText.textContent = HERO_STAGES[hStage].label;
        }
      }

      hCtx.save();
      hCtx.scale(heroCanvas.width / HW, heroCanvas.height / HH);
      renderHeroStage(hStage, hTime);
      hCtx.restore();

      requestAnimationFrame(heroLoop);
    }

    window.addEventListener("resize", resizeHero);
    resizeHero();
    if (heroStageText) heroStageText.textContent = HERO_STAGES[0].label;
    requestAnimationFrame(heroLoop);
  }

  // =========================================================================
  // 2. ABOUT SECTION ANIMATION (#aboutStoryCanvas) — DARK THEME
  // =========================================================================
  var aboutCanvas = document.getElementById("aboutStoryCanvas");
  if (aboutCanvas && aboutCanvas.getContext) {
    var aCtx = aboutCanvas.getContext("2d");
    var AW = 640;
    var AH = 420;
    var aTime = 0;
    var aLastTs = null;
    var ABOUT_CYCLE = 9.6;

    function resizeAbout() {
      var rect = aboutCanvas.parentElement.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      aboutCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
      aboutCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    }

    function aRect(x, y, w, h, r) {
      aCtx.beginPath();
      if (aCtx.roundRect) {
        aCtx.roundRect(x, y, w, h, r);
      } else {
        aCtx.rect(x, y, w, h);
      }
      aCtx.fill();
    }

    function clamp01(v) {
      return Math.max(0, Math.min(1, v));
    }

    function easeOut(t) {
      return 1 - Math.pow(1 - clamp01(t), 3);
    }

    function drawMiniShallot(x, y, scale) {
      aCtx.save();
      aCtx.translate(x, y);
      aCtx.scale(scale, scale);
      aCtx.fillStyle = "#e11d48";
      aCtx.beginPath();
      aCtx.ellipse(0, 2, 7, 6, 0, 0, Math.PI * 2);
      aCtx.fill();
      aCtx.strokeStyle = "#4ade80";
      aCtx.lineWidth = 2.5;
      aCtx.lineCap = "round";
      [-4, 0, 4].forEach(function (dx) {
        aCtx.beginPath();
        aCtx.moveTo(0, -3);
        aCtx.lineTo(dx, -13);
        aCtx.stroke();
      });
      aCtx.restore();
    }

    function renderAbout(t) {
      // Dark slate-forest background
      aCtx.fillStyle = "#111713";
      aCtx.fillRect(0, 0, AW, AH);

      aCtx.strokeStyle = "rgba(231, 185, 97, 0.08)";
      aCtx.lineWidth = 1;
      for (var gx = 32; gx < AW; gx += 32) {
        aCtx.beginPath();
        aCtx.moveTo(gx, 0);
        aCtx.lineTo(gx, AH);
        aCtx.stroke();
      }
      for (var gy = 32; gy < AH; gy += 32) {
        aCtx.beginPath();
        aCtx.moveTo(0, gy);
        aCtx.lineTo(AW, gy);
        aCtx.stroke();
      }

      var tableIn = easeOut(t / 0.8);
      var scanY = clamp01((t - 0.6) / 2.2);
      var flowP = clamp01((t - 2.8) / 2.2);
      var mapFillP = easeOut((t - 3.6) / 1.8);
      var badgeP = easeOut((t - 5.6) / 0.9);
      var pulse = 0.5 + 0.5 * Math.sin(t * 4.5);

      // Header pill
      aCtx.fillStyle = "#1c251f";
      aRect(24, 20, 250, 30, 15);
      aCtx.fillStyle = "#E7B961";
      aCtx.font = "bold 12px 'Open Sans', sans-serif";
      aCtx.fillText("TRANSFORMASI DATA SIG 2025", 42, 39);

      // LEFT: Dark BPS Table Card
      aCtx.save();
      aCtx.globalAlpha = tableIn;
      aCtx.fillStyle = "#18201b";
      aRect(24, 72, 232, 268, 14);
      aCtx.strokeStyle = "rgba(231, 185, 97, 0.25)";
      aCtx.lineWidth = 1.5;
      aCtx.strokeRect(24, 72, 232, 268);

      aCtx.fillStyle = "#232e27";
      aRect(24, 72, 232, 38, 10);
      aCtx.fillStyle = "#E7B961";
      aCtx.font = "bold 13px 'Open Sans', sans-serif";
      aCtx.fillText("Tabel BPS Kendal", 38, 96);

      var rows = [
        { name: "1. Gemuh", val: "944 ha", top: true },
        { name: "2. Ringinarum", val: "678 ha", top: true },
        { name: "3. Kangkung", val: "291 ha", top: true },
        { name: "4. Pegandon", val: "217 ha", top: false },
        { name: "5. Ngampel", val: "130 ha", top: false },
        { name: "7 Kec. Lain", val: "0 ha", zero: true }
      ];

      rows.forEach(function (r, idx) {
        var ry = 124 + idx * 34;
        var isScanned = scanY > idx / rows.length && scanY < (idx + 1.4) / rows.length;
        if (r.top && t > 2.0) {
          aCtx.fillStyle = "rgba(231, 185, 97, 0.16)";
          aRect(32, ry - 16, 216, 26, 6);
        } else if (isScanned) {
          aCtx.fillStyle = "rgba(74, 222, 128, 0.12)";
          aRect(32, ry - 16, 216, 26, 6);
        }

        aCtx.fillStyle = r.zero ? "#6b7280" : "#f3f4f6";
        aCtx.font = (r.top ? "bold " : "") + "12.5px 'Open Sans', sans-serif";
        aCtx.fillText(r.name, 40, ry);

        aCtx.textAlign = "right";
        aCtx.fillStyle = r.top ? "#E7B961" : r.zero ? "#6b7280" : "#cbd5e1";
        aCtx.fillText(r.val, 240, ry);
        aCtx.textAlign = "left";
      });
      aCtx.restore();

      // CENTER: Animated Flow
      if (flowP > 0) {
        for (var pIdx = 0; pIdx < 4; pIdx++) {
          var prog = flowP * 1.4 - pIdx * 0.15;
          if (prog > 0 && prog < 1) {
            var px = 262 + prog * 96;
            var py = 148 + pIdx * 34 + Math.sin(prog * Math.PI) * -14;
            aCtx.fillStyle = pIdx < 3 ? "#E7B961" : "#4ade80";
            aCtx.beginPath();
            aCtx.arc(px, py, 5, 0, Math.PI * 2);
            aCtx.fill();
          }
        }
        aCtx.strokeStyle = "#E7B961";
        aCtx.lineWidth = 3;
        aCtx.beginPath();
        aCtx.moveTo(266, 206);
        aCtx.lineTo(266 + Math.min(1, flowP * 1.5) * 76, 206);
        aCtx.stroke();
        if (flowP > 0.5) {
          aCtx.fillStyle = "#E7B961";
          aCtx.beginPath();
          aCtx.moveTo(350, 206);
          aCtx.lineTo(338, 199);
          aCtx.lineTo(338, 213);
          aCtx.closePath();
          aCtx.fill();
        }
      }

      // RIGHT: Stylized Kendal Map Card
      aCtx.fillStyle = "#18201b";
      aRect(362, 60, 254, 280, 14);
      aCtx.strokeStyle = "rgba(231, 185, 97, 0.25)";
      aCtx.lineWidth = 1.5;
      aCtx.strokeRect(362, 60, 254, 280);

      var regions = [
        { pts: [[415, 115], [465, 108], [472, 152], [420, 158]], color: "#96cc00", top: true },
        { pts: [[438, 158], [492, 150], [498, 205], [442, 208]], color: "#003300", top: true },
        { pts: [[400, 175], [442, 168], [445, 224], [398, 218]], color: "#2a8000", top: true },
        { pts: [[494, 156], [540, 148], [545, 205], [498, 205]], color: "#55ff00", top: false },
        { pts: [[382, 128], [418, 120], [422, 172], [380, 168]], color: "#aaff7f", top: false },
        { pts: [[542, 140], [588, 155], [582, 215], [545, 205]], color: "#9ca3af", top: false },
        { pts: [[402, 222], [538, 210], [568, 272], [428, 282]], color: "#9ca3af", top: false }
      ];

      regions.forEach(function (reg) {
        aCtx.beginPath();
        reg.pts.forEach(function (pt, idx) {
          if (idx === 0) aCtx.moveTo(pt[0], pt[1]);
          else aCtx.lineTo(pt[0], pt[1]);
        });
        aCtx.closePath();

        if (mapFillP > 0.05) {
          aCtx.fillStyle = reg.color;
          aCtx.globalAlpha = mapFillP;
          aCtx.fill();
          aCtx.globalAlpha = 1;
        } else {
          aCtx.fillStyle = "#232e27";
          aCtx.fill();
        }

        aCtx.strokeStyle = reg.top && badgeP > 0.3 ? "#E7B961" : "#4b5563";
        aCtx.lineWidth = reg.top && badgeP > 0.3 ? 2 : 1.2;
        aCtx.stroke();
      });

      if (badgeP > 0.2) {
        drawMiniShallot(468, 178, 0.9 + pulse * 0.14);
        drawMiniShallot(422, 196, 0.85 + pulse * 0.14);
        drawMiniShallot(445, 134, 0.8 + pulse * 0.14);
      }

      aCtx.fillStyle = "#003300";
      aRect(378, 304, 14, 14, 3);
      aCtx.strokeStyle = "#4b5563";
      aCtx.strokeRect(378, 304, 14, 14);
      aCtx.fillStyle = "#e5e7eb";
      aCtx.font = "11px 'Open Sans', sans-serif";
      aCtx.fillText("Pusat Panen", 398, 315);

      aCtx.fillStyle = "#9ca3af";
      aRect(486, 304, 14, 14, 3);
      aCtx.fillStyle = "#9ca3af";
      aCtx.fillText("0 ha (Tanpa Panen)", 506, 315);

      // BOTTOM CALLOUT
      aCtx.save();
      aCtx.globalAlpha = badgeP;
      aCtx.fillStyle = "#1c251f";
      aRect(24, 356, 592, 44, 12);
      aCtx.strokeStyle = "rgba(231, 185, 97, 0.35)";
      aCtx.strokeRect(24, 356, 592, 44);
      aCtx.fillStyle = "#E7B961";
      aCtx.font = "bold 13px 'Open Sans', sans-serif";
      aCtx.fillText("Gemuh + Ringinarum + Kangkung = 76% Total Panen (2.525 ha)", 44, 383);
      aCtx.restore();
    }

    function aboutLoop(ts) {
      if (aLastTs === null) aLastTs = ts;
      var dt = Math.min(0.1, (ts - aLastTs) / 1000);
      aLastTs = ts;

      aTime = (aTime + dt) % ABOUT_CYCLE;

      aCtx.save();
      aCtx.scale(aboutCanvas.width / AW, aboutCanvas.height / AH);
      renderAbout(aTime);
      aCtx.restore();

      requestAnimationFrame(aboutLoop);
    }

    window.addEventListener("resize", resizeAbout);
    resizeAbout();
    requestAnimationFrame(aboutLoop);
  }
})();
