export type DayPeriod = 'Pagi' | 'Siang' | 'Sore' | 'Malam';

export interface HudSnapshot {
  muted: boolean;
  dayPeriod: DayPeriod;
  dayProgress: number; // 0..1 within current day
  clockText: string; // HH:MM game clock (lamps ON 18:00, OFF 07:00)
  isCrouching: boolean;
  isSprinting: boolean;
  sprintToggled: boolean;
  crouchToggled: boolean;
  isGrounded: boolean;
  joyVisualX: number; // -1..1 for keyboard mirroring
  joyVisualY: number; // -1..1
  nearDoor: boolean;
  doorOpen: boolean;
  posX: number;
  posY: number;
  posZ: number;
  webglUnavailable: boolean;
}

export interface InputState {
  moveX: number; // -1 (left) to 1 (right)
  moveY: number; // -1 (backward) to 1 (forward)
  jumpHeld: boolean;
  jumpBuffered: number; // seconds remaining
  sprintHeld: boolean;
  sprintToggled: boolean;
  crouchHeld: boolean;
  crouchToggled: boolean;
  keyForward: boolean;
  keyBack: boolean;
  keyLeft: boolean;
  keyRight: boolean;
  keyJump: boolean;
  keySprint: boolean;
  keyCrouch: boolean;
  joyX: number;
  joyY: number;
  joyActive: boolean;
  camYawDelta: number;
  camPitchDelta: number;
}

export const DAY_DURATION_SEC = 240;

export function createInitialInput(): InputState {
  return {
    moveX: 0,
    moveY: 0,
    jumpHeld: false,
    jumpBuffered: 0,
    sprintHeld: false,
    sprintToggled: false,
    crouchHeld: false,
    crouchToggled: false,
    keyForward: false,
    keyBack: false,
    keyLeft: false,
    keyRight: false,
    keyJump: false,
    keySprint: false,
    keyCrouch: false,
    joyX: 0,
    joyY: 0,
    joyActive: false,
    camYawDelta: 0,
    camPitchDelta: 0,
  };
}
