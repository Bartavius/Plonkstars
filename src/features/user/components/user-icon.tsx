import type { UserIconCosmetics } from "@/features/cosmetics/types/user-icon-cosmetics";
import type { UserProfile } from "@/features/user/types/user-profile";

interface UserIconProps {
  data: UserIconCosmetics | Pick<UserProfile, "user_cosmetics">;
  className?: string;
}
function UserIcon({ data, className }: UserIconProps) {
  if ("user_cosmetics" in data) {
    data = data.user_cosmetics;
  }

  function getColor(color: number) {
    return `#${color.toString(16).padStart(6, "0")}`;
  }

  const face = data.face;
  const hat = data.hat;
  const body = data.body;
  const teamColor = data.team_color ? getColor(data.team_color) : undefined;

  return (
    <div className={`${className ? className : "w-full h-full"}`}>
      <div className="relative flex justify-center items-center max-w-full max-h-full aspect-square">
        {/* eslint-disable-next-line @next/next/no-img-element -- layered avatar images; next/image not configured */}
        <img
          src="/PlonkStarsAvatar.png"
          style={{
            filter: `hue-rotate(${data.hue}deg) saturate(${data.saturation}%) brightness(${data.brightness}%) ${
              teamColor
                ? `
      drop-shadow(0px 0px 1px ${teamColor})
      drop-shadow(0px 0px 2px ${teamColor})
    `
                : ""
            }`,
          }}
          alt=""
          className="w-full h-full pixelated"
        />

        {face && (
          <div
            className="absolute flex justify-center items-center w-full h-full"
            style={{
              top: `${face.top_position}%`,
              left: `${face.left_position}%`,
              transform: `scale(${face.scale})`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- layered avatar images; next/image not configured */}
            <img
              src={`/cosmetics/FACE/${face.image}`}
              alt={face.item_name}
              className="object-contain w-full h-full pixelated aspect-square"
            />
          </div>
        )}

        {body && (
          <div
            className="absolute flex justify-center items-center w-full h-full"
            style={{
              top: `${body.top_position}%`,
              left: `${body.left_position}%`,
              transform: `scale(${body.scale})`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- layered avatar images; next/image not configured */}
            <img
              src={`/cosmetics/BODY/${body.image}`}
              alt={body.item_name}
              className="object-contain w-full h-full pixelated aspect-square"
            />
          </div>
        )}

        {hat && (
          <div
            className="absolute flex justify-center items-center w-full h-full"
            style={{
              top: `${hat.top_position}%`,
              left: `${hat.left_position}%`,
              transform: `scale(${hat.scale})`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- layered avatar images; next/image not configured */}
            <img
              src={`/cosmetics/HAT/${hat.image}`}
              alt={hat.item_name}
              className="object-contain w-full h-full pixelated aspect-square"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export { UserIcon };
