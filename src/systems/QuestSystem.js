/**
 * Tracks progress toward waking all spirits, updates the UI counter,
 * and fires the "tree blooms" transformation moment when complete.
 */
export class QuestSystem {
  constructor(spirits, totalCount, onComplete) {
    this.spirits = spirits;
    this.total = totalCount;
    this.collected = 0;
    this.onComplete = onComplete;
    this.countEl = document.getElementById("quest-count");
    this.messageEl = document.getElementById("bloom-message");
  }

  /** Call every frame with the fox's current position */
  checkCollisions(foxPosition, radius = 1) {
    this.spirits.forEach((s) => {
      if (s.userData.collected) return;
      const dist = foxPosition.distanceTo(s.position);
      if (dist < radius) {
        this.collect(s);
      }
    });
  }

  collect(spirit) {
    spirit.userData.collected = true;
    spirit.visible = false;
    this.collected += 1;
    this.countEl.textContent = `${this.collected} / ${this.total}`;

    if (this.collected >= this.total) {
      this.triggerBloom();
    }
  }

  triggerBloom() {
    if (this.onComplete) this.onComplete();

    this.messageEl.classList.remove("hidden");
    this.messageEl.classList.add("visible");
    setTimeout(() => {
      this.messageEl.classList.remove("visible");
      this.messageEl.classList.add("hidden");
    }, 5000);
  }
}
