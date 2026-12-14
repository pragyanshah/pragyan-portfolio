/**
 * Shared Wind & Scroll Jolt Physics Field.
 * Combines vertical scroll velocity, sudden scroll jolts, ambient breezes,
 * and pointer movement puffs so particles, ribbons, and hanging slips respond cohesively.
 */
export class WindField {
  constructor() {
    this.drag = 0;
    this.jolt = 0;
    this.prevVel = 0;
    this.gusts = [];
    this.puffs = [];
    this.timeSec = 0;
    this.nextGust = 3.5;
    this.energy = 1;
  }

  addGust(dir = Math.random() > 0.3 ? 1 : -1, strength = 0.8 + Math.random() * 0.9) {
    this.gusts.push({
      dir,
      strength,
      width: 640 + Math.random() * 460,
      speed: 440 + Math.random() * 320,
      x0: dir > 0 ? -240 : (typeof window !== 'undefined' ? window.innerWidth + 240 : 1400),
      t0: this.timeSec,
    });
    if (this.gusts.length > 6) this.gusts.shift();
  }

  addPuff(x, y, vx) {
    this.puffs.push({ x, y, vx, r: 190, t: this.timeSec });
    if (this.puffs.length > 10) this.puffs.shift();
  }

  step(nowMs, dtMs, scrollVelocity, reducedMotion = false) {
    this.timeSec = nowMs / 1000;
    const dt = Math.min(dtMs, 48) / 1000;
    if (reducedMotion || dt <= 0) {
      this.drag = 0;
      this.jolt = 0;
      return;
    }

    const clampedVel = Math.max(-36, Math.min(36, scrollVelocity));
    const targetDrag = Math.max(-2.6, Math.min(2.6, -clampedVel * 0.085));
    this.drag += (targetDrag - this.drag) * (1 - Math.exp(-dt / 0.16));

    const force = clampedVel * 60;
    const targetJolt = (force - this.prevVel) / Math.max(dt, 0.004);
    this.jolt += (targetJolt - this.jolt) * (1 - Math.exp(-dt / 0.06));
    this.prevVel = force;

    const targetEnergy = 1 + Math.min(2.4, Math.abs(clampedVel) * 0.04);
    this.energy += (targetEnergy - this.energy) * (1 - Math.exp(-dt / 0.45));

    if (this.timeSec > this.nextGust) {
      this.addGust();
      this.nextGust = this.timeSec + 5.5 + Math.random() * 6.5;
    }

    for (let i = this.gusts.length - 1; i >= 0; i -= 1) {
      if (this.timeSec - this.gusts[i].t0 > 4.2) {
        this.gusts.splice(i, 1);
      }
    }
    for (let i = this.puffs.length - 1; i >= 0; i -= 1) {
      if (this.timeSec - this.puffs[i].t > 1.2) {
        this.puffs.splice(i, 1);
      }
    }
  }

  sampleAt(x, y) {
    const ambient =
      Math.sin(this.timeSec * 0.65 + x * 0.002 + y * 0.0015) * 0.28 +
      Math.cos(this.timeSec * 1.15 - x * 0.0014) * 0.16;

    let gustForce = 0;
    for (let i = 0; i < this.gusts.length; i += 1) {
      const g = this.gusts[i];
      const cx = g.x0 + g.dir * g.speed * (this.timeSec - g.t0);
      const dist = (x - cx) / g.width;
      gustForce += Math.exp(-dist * dist * 3.2) * g.strength * g.dir;
    }

    let puffForce = 0;
    for (let i = 0; i < this.puffs.length; i += 1) {
      const p = this.puffs[i];
      const age = this.timeSec - p.t;
      const d = Math.hypot(x - p.x, y - p.y);
      if (d < p.r) {
        const falloff = (1 - d / p.r) * Math.max(0, 1 - age / 1.1);
        puffForce += p.vx * falloff * 0.08;
      }
    }

    return this.drag + ambient + gustForce + puffForce;
  }
}

export const windField = new WindField();
