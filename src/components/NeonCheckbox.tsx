import React, { type InputHTMLAttributes, useState } from "react";

interface NeonCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
}

const NeonCheckbox: React.FC<NeonCheckboxProps> = ({
  label,
  className = "",
  checked: controlledChecked,
  defaultChecked,
  onChange,
  ...props
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked || false);

  const isControlled = controlledChecked !== undefined;
  const isChecked = isControlled ? controlledChecked : internalChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setInternalChecked(e.target.checked);
    }
    onChange?.(e);
  };

  const neonCheckboxStyles = {
    "--primary": "#C0392B",
    "--primary-dark": "#A93226",
    "--primary-light": "#E74C3C",
    "--size": "28px",
  } as React.CSSProperties;

  return (
    <label
      className={`relative inline-block cursor-pointer ${className}`}
      style={neonCheckboxStyles}
    >
      <input
        type="checkbox"
        className="hidden"
        checked={isChecked}
        onChange={handleChange}
        {...props}
      />

      <div className="flex items-center gap-3">
        <div
          className="relative"
          style={{ width: "var(--size)", height: "var(--size)" }}
        >
          {/* Frame */}
          <div
            className={`absolute inset-0 rounded border-2 transition-all duration-400 ${
              isChecked
                ? "border-[var(--primary)] bg-[rgba(192,57,43,0.1)]"
                : "border-[var(--primary-dark)] bg-black/40"
            }`}
          >
            {/* Check */}
            <div className="absolute inset-[2px] flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className={`w-4/5 h-4/5 fill-none stroke-[var(--primary)] stroke-[3] stroke-linecap-round stroke-linejoin-round origin-center transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isChecked
                    ? "[stroke-dashoffset:0] scale-110"
                    : "[stroke-dashoffset:40]"
                }`}
                style={{ strokeDasharray: 40 }}
              >
                <path d="M3,12.5l7,7L21,5"></path>
              </svg>
            </div>

            {/* Glow */}
            <div
              className={`absolute -inset-0.5 rounded bg-[var(--primary)] blur-md transition-opacity duration-400 ${
                isChecked ? "opacity-20" : "opacity-0"
              }`}
            />

            {/* Border animations */}
            {isChecked && (
              <>
                <span className="absolute top-0 left-[-100%] w-10 h-[2px] bg-[var(--primary)] animate-[borderFlow1_2s_linear_infinite]" />
                <span className="absolute top-[-100%] right-0 w-[2px] h-10 bg-[var(--primary)] animate-[borderFlow2_2s_linear_infinite]" />
                <span className="absolute bottom-0 right-[-100%] w-10 h-[2px] bg-[var(--primary)] animate-[borderFlow3_2s_linear_infinite]" />
                <span className="absolute bottom-[-100%] left-0 w-[2px] h-10 bg-[var(--primary)] animate-[borderFlow4_2s_linear_infinite]" />
              </>
            )}
          </div>

          {/* Effects */}
          {isChecked && (
            <>
              {/* Particles */}
              <div className="absolute inset-0 pointer-events-none">
                {[
                  ["25px", "-25px"], ["-25px", "-25px"], ["25px", "25px"], ["-25px", "25px"],
                  ["35px", "0px"], ["-35px", "0px"], ["0px", "35px"], ["0px", "-35px"],
                  ["20px", "-30px"], ["-20px", "30px"], ["30px", "20px"], ["-30px", "-20px"],
                ].map(([tx, ty], i) => (
                  <span
                    key={i}
                    className="absolute w-1 h-1 bg-[var(--primary)] rounded-full pointer-events-none top-1/2 left-1/2 shadow-[0_0_6px_var(--primary)] animate-[particleExplosion_0.6s_ease-out_forwards]"
                    style={{ "--tx": tx, "--ty": ty } as React.CSSProperties}
                  />
                ))}
              </div>
              {/* Rings */}
              <div className="absolute -inset-5 pointer-events-none">
                {[0, 0.1, 0.2].map((delay, i) => (
                  <div
                    key={i}
                    className="absolute inset-0 rounded-full border border-[var(--primary)] animate-[ringPulse_0.6s_ease-out_forwards]"
                    style={{ animationDelay: `${delay}s` }}
                  />
                ))}
              </div>
              {/* Sparks */}
              <div className="absolute inset-0 pointer-events-none">
                {[0, 90, 180, 270].map((deg, i) => (
                  <span
                    key={i}
                    className="absolute w-5 h-px bg-gradient-to-r from-[var(--primary)] to-transparent top-1/2 left-1/2 animate-[sparkFlash_0.6s_ease-out_forwards]"
                    style={{ transform: `rotate(${deg}deg) translateX(0)` } as React.CSSProperties}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {label && (
          <span className="text-sm text-foreground font-medium">{label}</span>
        )}
      </div>

      <style>{`
        @keyframes borderFlow1 {
          0% { transform: translateX(0); }
          100% { transform: translateX(200%); }
        }
        @keyframes borderFlow2 {
          0% { transform: translateY(0); }
          100% { transform: translateY(200%); }
        }
        @keyframes borderFlow3 {
          0% { transform: translateX(0); }
          100% { transform: translateX(-200%); }
        }
        @keyframes borderFlow4 {
          0% { transform: translateY(0); }
          100% { transform: translateY(-200%); }
        }
        @keyframes particleExplosion {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
          20% { opacity: 1; }
          100% { 
            transform: translate(calc(-50% + var(--tx, 20px)), calc(-50% + var(--ty, 20px))) scale(0);
            opacity: 0;
          }
        }
        @keyframes ringPulse {
          0% { transform: scale(0.5); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }
        @keyframes sparkFlash {
          0% { opacity: 1; transform: rotate(var(--r, 0deg)) translateX(0) scale(1); }
          100% { opacity: 0; transform: rotate(var(--r, 0deg)) translateX(30px) scale(0); }
        }
      `}</style>
    </label>
  );
};

export { NeonCheckbox };
