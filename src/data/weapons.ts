import { WEAPON_TICKETS_PART_1, type WeaponTicketSpec } from "./weaponsPart1";
import { WEAPON_TICKETS_PART_2 } from "./weaponsPart2";

export const WEAPON_DIVISION_META = {
  label: "Fan va Texnologiya",
  kicker: "STEM va Zamonaviy Texnika",
  description:
    "15 ta kompleks STEM va texnologiya bileti · har bir biletda o‘quv qo‘llanmaga mos 120 ta savol (4 modul × 30 savol).",
};

export const WEAPON_TICKETS: WeaponTicketSpec[] = [
  ...WEAPON_TICKETS_PART_1,
  ...WEAPON_TICKETS_PART_2,
];

export type { WeaponProfileSpec, WeaponTicketSpec } from "./weaponsPart1";
