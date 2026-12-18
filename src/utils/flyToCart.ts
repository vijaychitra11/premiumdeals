export function animateFlyToCart(
  sourceEl: HTMLElement | null,
  targetEl: HTMLElement | null,
  onImpact: () => void
): void {
  if (
    !sourceEl ||
    !targetEl ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    onImpact();
    return;
  }

  const a = sourceEl.getBoundingClientRect();
  const b = targetEl.getBoundingClientRect();
  if (b.width === 0 && b.height === 0) {
    onImpact();
    return;
  }

  const sourceIcon = sourceEl.querySelector('[data-deal-icon="true"]') as HTMLElement | null;
  const size = Math.min(a.width, a.height, 68);
  const sx = a.left + a.width / 2 - size / 2;
  const sy = a.top + a.height / 2 - size / 2 - 14;
  const ex = b.left + b.width / 2 - size / 2;
  const ey = b.top + b.height / 2 - size / 2;
  const cx = (sx + ex) / 2;
  const cy = Math.min(sy, ey) - 120;

  const delays = [0, 55, 110];
  const opacities = [0.96, 0.36, 0.16];

  delays.forEach((delay, idx) => {
    const ghost = document.createElement('div');
    ghost.style.cssText = `
      position: fixed;
      left: 0;
      top: 0;
      width: ${size}px;
      height: ${size}px;
      z-index: ${70 - idx};
      pointer-events: none;
      border-radius: 18px;
      border: 1px solid ${sourceIcon?.style.borderColor || 'rgba(96, 165, 250, 0.65)'};
      background: ${sourceIcon?.style.background || 'linear-gradient(145deg, #2563EB 0%, #1E3A8A 100%)'};
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.22);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    `;

    const sourceSvg = sourceIcon?.querySelector('svg');
    if (sourceSvg) {
      const clonedSvg = sourceSvg.cloneNode(true) as SVGSVGElement;
      clonedSvg.style.width = '56%';
      clonedSvg.style.height = '56%';
      const idSuffix = `-fly-${idx}-${Date.now()}`;
      clonedSvg.querySelectorAll('[id]').forEach((node) => {
        const oldId = node.getAttribute('id');
        if (!oldId) return;
        const nextId = `${oldId}${idSuffix}`;
        node.setAttribute('id', nextId);
        clonedSvg.querySelectorAll('[fill], [stroke]').forEach((target) => {
          ['fill', 'stroke'].forEach((attr) => {
            const val = target.getAttribute(attr);
            if (val === `url(#${oldId})`) {
              target.setAttribute(attr, `url(#${nextId})`);
            }
          });
        });
      });
      ghost.appendChild(clonedSvg);
    }

    document.body.appendChild(ghost);

    const keyframes: Keyframe[] = [
      {
        transform: `translate3d(${sx}px, ${sy + 14}px, 0) scale(1)`,
        opacity: opacities[idx],
        offset: 0,
      },
      {
        transform: `translate3d(${sx}px, ${sy}px, 0) scale(1.18) rotate(-6deg)`,
        opacity: opacities[idx],
        offset: 0.14,
      },
    ];

    for (let i = 1; i <= 18; i++) {
      const t = i / 18;
      const u = 1 - t;
      const x = u * u * sx + 2 * u * t * cx + t * t * ex;
      const y = u * u * sy + 2 * u * t * cy + t * t * ey;
      const s = 1 - 0.74 * t;
      const stretch = Math.sin(t * Math.PI);
      keyframes.push({
        transform: `translate3d(${x}px, ${y}px, 0) scale(${s * (1 + 0.18 * stretch)}, ${
          s * (1 - 0.12 * stretch)
        }) rotate(${-6 + t * 320}deg)`,
        opacity: opacities[idx] * (t > 0.9 ? 0.5 : 1),
        offset: 0.14 + 0.86 * t,
      });
    }

    const anim = ghost.animate(keyframes, {
      duration: 760,
      delay,
      fill: 'both',
      easing: 'cubic-bezier(0.45, 0, 0.55, 1)',
    });

    anim.onfinish = () => {
      ghost.remove();
      if (idx === 0) {
        spawnImpactBurst(b.left + b.width / 2, b.top + b.height / 2);
        onImpact();
      }
    };
  });
}

function spawnImpactBurst(cx: number, cy: number): void {
  const ring = document.createElement('div');
  ring.style.cssText = `
    position: fixed;
    left: ${cx - 22}px;
    top: ${cy - 22}px;
    width: 44px;
    height: 44px;
    border-radius: 999px;
    border: 2px solid #60A5FA;
    z-index: 68;
    pointer-events: none;
  `;
  document.body.appendChild(ring);
  ring.animate(
    [
      { transform: 'scale(0.5)', opacity: 0.9 },
      { transform: 'scale(2.4)', opacity: 0 },
    ],
    { duration: 520, easing: 'ease-out' }
  ).onfinish = () => ring.remove();

  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2;
    const dist = 32 + Math.random() * 24;
    const spark = document.createElement('div');
    spark.style.cssText = `
      position: fixed;
      left: ${cx - 3}px;
      top: ${cy - 3}px;
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: ${i % 2 === 0 ? '#60A5FA' : '#F4F4F5'};
      z-index: 68;
      pointer-events: none;
    `;
    document.body.appendChild(spark);
    spark.animate(
      [
        { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
        {
          transform: `translate3d(${Math.cos(angle) * dist}px, ${
            Math.sin(angle) * dist
          }px, 0) scale(0.2)`,
          opacity: 0,
        },
      ],
      { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    ).onfinish = () => spark.remove();
  }

  const plus = document.createElement('div');
  plus.textContent = '+1';
  plus.style.cssText = `
    position: fixed;
    left: ${cx - 12}px;
    top: ${cy - 34}px;
    z-index: 69;
    pointer-events: none;
    font-family: "JetBrains Mono", monospace;
    font-size: 12px;
    font-weight: 600;
    color: #60A5FA;
  `;
  document.body.appendChild(plus);
  plus.animate(
    [
      { transform: 'translate3d(0, 0, 0)', opacity: 0 },
      { transform: 'translate3d(0, -12px, 0)', opacity: 1, offset: 0.25 },
      { transform: 'translate3d(0, -34px, 0)', opacity: 0 },
    ],
    { duration: 820, easing: 'ease-out' }
  ).onfinish = () => plus.remove();
}
