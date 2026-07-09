// import * as THREE from "three";
//
// /**
//  * Handles keyboard input, moves the fox, rotates it to face travel
//  * direction, and smoothly follows it with a third-person camera.
//  */
// export class Controls {
//   constructor(fox, camera, bounds = 18) {
//     this.fox = fox;
//     this.camera = camera;
//     this.bounds = bounds;
//
//     this.keys = {};
//     this.velocity = new THREE.Vector3();
//     this.speed = 5.5;
//     this.walkCycle = 0;
//
//     this.cameraOffset = new THREE.Vector3(0, 4.2, 6.5);
//     this.cameraTarget = new THREE.Vector3();
//
//     window.addEventListener("keydown", (e) => (this.keys[e.key.toLowerCase()] = true));
//     window.addEventListener("keyup", (e) => (this.keys[e.key.toLowerCase()] = false));
//   }
//
//   isMoving() {
//     return this.keys["w"] || this.keys["a"] || this.keys["s"] || this.keys["d"] ||
//       this.keys["arrowup"] || this.keys["arrowdown"] || this.keys["arrowleft"] || this.keys["arrowright"];
//   }
//
//   update(delta) {
//     const dir = new THREE.Vector3();
//     if (this.keys["w"] || this.keys["arrowup"]) dir.z -= 1;
//     if (this.keys["s"] || this.keys["arrowdown"]) dir.z += 1;
//     if (this.keys["a"] || this.keys["arrowleft"]) dir.x -= 1;
//     if (this.keys["d"] || this.keys["arrowright"]) dir.x += 1;
//
//     const moving = dir.lengthSq() > 0;
//     if (moving) {
//       dir.normalize();
//       this.fox.position.x += dir.x * this.speed * delta;
//       this.fox.position.z += dir.z * this.speed * delta;
//
//       // Clamp to village bounds
//       this.fox.position.x = THREE.MathUtils.clamp(this.fox.position.x, -this.bounds, this.bounds);
//       this.fox.position.z = THREE.MathUtils.clamp(this.fox.position.z, -this.bounds, this.bounds * 1.4);
//
//       const targetAngle = Math.atan2(dir.x, dir.z);
//       this.fox.rotation.y = lerpAngle(this.fox.rotation.y, targetAngle, 0.2);
//
//       // Simple walk bob for legs + tail wag
//       this.walkCycle += delta * 10;
//       this.fox.userData.legs.forEach((leg, i) => {
//         leg.position.y = 0.15 + Math.sin(this.walkCycle + i * Math.PI) * 0.05;
//       });
//       this.fox.position.y = Math.abs(Math.sin(this.walkCycle * 0.5)) * 0.06;
//       this.fox.userData.tail.rotation.z = Math.sin(this.walkCycle * 0.5) * 0.15;
//     } else {
//       this.fox.position.y = THREE.MathUtils.lerp(this.fox.position.y, 0, 0.2);
//     }
//
//     // Camera follows smoothly behind the fox
//     const desiredPos = this.fox.position.clone().add(this.cameraOffset);
//     this.camera.position.lerp(desiredPos, 0.06);
//     this.cameraTarget.lerp(this.fox.position.clone().add(new THREE.Vector3(0, 0.8, 0)), 0.1);
//     this.camera.lookAt(this.cameraTarget);
//   }
// }
//
// function lerpAngle(a, b, t) {
//   let diff = b - a;
//   while (diff > Math.PI) diff -= Math.PI * 2;
//   while (diff < -Math.PI) diff += Math.PI * 2;
//   return a + diff * t;
// }
import * as THREE from "three";

/**
 * Handles keyboard input, moves the fox with smooth acceleration and
 * deceleration (instead of snapping to full speed instantly), rotates it
 * to face travel direction, and smoothly follows it with a camera.
 */
export class Controls {
  constructor(fox, camera, bounds = 18) {
    this.fox = fox;
    this.camera = camera;
    this.bounds = bounds;

    this.keys = {};
    this.velocity = new THREE.Vector3();
    this.speed = 5.5;
    this.accelRate = 9;   // how quickly velocity approaches target speed
    this.decelRate = 11;  // how quickly velocity settles to 0 (slightly snappier stop)
    this.walkCycle = 0;

    this.cameraOffset = new THREE.Vector3(0, 4.2, 6.5);
    this.cameraTarget = new THREE.Vector3();

    window.addEventListener("keydown", (e) => (this.keys[e.key.toLowerCase()] = true));
    window.addEventListener("keyup", (e) => (this.keys[e.key.toLowerCase()] = false));
  }

  isMoving() {
    return Math.hypot(this.velocity.x, this.velocity.z) > 0.15;
  }

  update(delta) {
    const dir = new THREE.Vector3();
    if (this.keys["w"] || this.keys["arrowup"]) dir.z -= 1;
    if (this.keys["s"] || this.keys["arrowdown"]) dir.z += 1;
    if (this.keys["a"] || this.keys["arrowleft"]) dir.x -= 1;
    if (this.keys["d"] || this.keys["arrowright"]) dir.x += 1;

    const inputActive = dir.lengthSq() > 0;
    if (inputActive) dir.normalize();

    const targetVelX = inputActive ? dir.x * this.speed : 0;
    const targetVelZ = inputActive ? dir.z * this.speed : 0;

    // Exponential smoothing: frame-rate independent, and decelerates a
    // touch faster than it accelerates for a responsive feel.
    const rate = inputActive ? this.accelRate : this.decelRate;
    const t = 1 - Math.exp(-rate * delta);
    this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, targetVelX, t);
    this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, targetVelZ, t);

    this.fox.position.x += this.velocity.x * delta;
    this.fox.position.z += this.velocity.z * delta;

    // Clamp to village bounds
    this.fox.position.x = THREE.MathUtils.clamp(this.fox.position.x, -this.bounds, this.bounds);
    this.fox.position.z = THREE.MathUtils.clamp(this.fox.position.z, -this.bounds * 2.7, this.bounds * 1.4);

    const speedMag = Math.hypot(this.velocity.x, this.velocity.z);

    if (speedMag > 0.15) {
      const targetAngle = Math.atan2(this.velocity.x, this.velocity.z);
      this.fox.rotation.y = lerpAngle(this.fox.rotation.y, targetAngle, 0.18);

      // Walk bob scales with actual speed, so sliding to a stop looks natural
      this.walkCycle += delta * 10 * (speedMag / this.speed);
      this.fox.userData.legs.forEach((leg, i) => {
        leg.position.y = 0.15 + Math.sin(this.walkCycle + i * Math.PI) * 0.05;
      });
      this.fox.position.y = Math.abs(Math.sin(this.walkCycle * 0.5)) * 0.06;
      this.fox.userData.tail.rotation.z = Math.sin(this.walkCycle * 0.5) * 0.15;
    } else {
      this.fox.position.y = THREE.MathUtils.lerp(this.fox.position.y, 0, 0.2);
    }

    // Camera follows smoothly behind the fox
    const desiredPos = this.fox.position.clone().add(this.cameraOffset);
    this.camera.position.lerp(desiredPos, 0.06);
    this.cameraTarget.lerp(this.fox.position.clone().add(new THREE.Vector3(0, 0.8, 0)), 0.1);
    this.camera.lookAt(this.cameraTarget);
  }
}

function lerpAngle(a, b, t) {
  let diff = b - a;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}