import { useCallback, useEffect, useRef, useState, type CSSProperties, type ChangeEvent } from "react";
import { verifyOtpCode } from "@/lib/otpAuth";
import "./OtpLockScreen.css";

type Phase = "idle" | "verifying" | "error" | "success";

interface ReelState {
  strip: string[];
  shift: string;
  spin: number;
}

interface OtpLockScreenProps {
  email: string;
  onUnlocked?: () => void;
}

const PARTICLES = [
  { x: -148, y: -58 },
  { x: -96, y: -118 },
  { x: 112, y: -96 },
  { x: 154, y: 24 },
  { x: -162, y: 46 },
  { x: 64, y: -142 },
  { x: -52, y: 126 },
  { x: 126, y: 96 },
];

const randomDigit = () => String(Math.floor(Math.random() * 10));

export default function OtpLockScreen({ email, onUnlocked }: OtpLockScreenProps) {
  const [reels, setReels] = useState<ReelState[]>(() =>
    [0, 1, 2, 3, 4, 5, 6, 7].map(() => ({ strip: ["0"], shift: "0%", spin: 0 })),
  );
  const [code, setCode] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [shaking, setShaking] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const codeRef = useRef("");
  const verifyStarted = useRef(false);
  const mountedRef = useRef(true);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    mountedRef.current = true;
    inputRef.current?.focus();
    return () => {
      mountedRef.current = false;
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const applyCode = useCallback((next: string) => {
    const prev = codeRef.current;
    if (phase !== "idle" || next === prev || next.length > 8) return;

    codeRef.current = next;
    setCode(next);
    setReels((current) =>
      current.map((reel, index) => {
        const target = next[index] ?? "0";
        const last = reel.strip[reel.strip.length - 1];
        if (target === last) return reel;
        const strip = index < next.length ? [last, randomDigit(), randomDigit(), target] : [last, "0"];
        return { strip, shift: strip.length === 4 ? "-75%" : "-50%", spin: reel.spin + 1 };
      }),
    );
  }, [phase]);

  // Al completar 8 dígitos se verifica con Supabase.
  useEffect(() => {
    if (code.length !== 8 || phase !== "idle" || verifyStarted.current) return;
    verifyStarted.current = true;
    setPhase("verifying");

    (async () => {
      const ok = await verifyOtpCode(email, code);
      if (!mountedRef.current) return;

      if (ok) {
        setPhase("success");
        setReels((current) =>
          current.map((reel, index) => {
            const last = reel.strip[reel.strip.length - 1];
            return {
              strip: [last, randomDigit(), randomDigit(), "UNLOCKED"[index]],
              shift: "-75%",
              spin: reel.spin + 1,
            };
          }),
        );
        onUnlocked?.();
        return;
      }

      setPhase("error");
      setShaking(true);
      setReels((current) =>
        current.map((reel) => {
          const last = reel.strip[reel.strip.length - 1];
          return { strip: [last, randomDigit(), randomDigit(), "0"], shift: "-75%", spin: reel.spin + 1 };
        }),
      );
      timers.current.push(window.setTimeout(() => setShaking(false), 520));
      timers.current.push(
        window.setTimeout(() => {
          codeRef.current = "";
          setCode("");
          setPhase("idle");
          verifyStarted.current = false;
          setReels((current) =>
            current.map((reel) => ({ strip: ["0"], shift: "0%", spin: reel.spin + 1 })),
          );
          if (inputRef.current) {
            inputRef.current.value = "";
            inputRef.current.focus();
          }
        }, 1100),
      );
    })();
  }, [code, phase, onUnlocked, email]);

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (phase !== "idle") {
      event.target.value = codeRef.current;
      return;
    }
    const digits = event.target.value.replace(/\D/g, "").slice(0, 8);
    event.target.value = digits;
    applyCode(digits);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (document.activeElement === inputRef.current || phase !== "idle") return;
      if (/^[0-9]$/.test(event.key)) applyCode((codeRef.current + event.key).slice(0, 8));
      else if (event.key === "Backspace") applyCode(codeRef.current.slice(0, -1));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, applyCode]);

  const shacklePath = "M45 195 V115 A115 115 0 0 1 275 115 V195";

  return (
    <div
      className={`otp-screen${phase === "error" ? " is-error" : ""}${phase === "success" ? " is-success" : ""}`}
      onPointerDown={() => {
        if (phase === "idle") inputRef.current?.focus();
      }}
    >
      <div className="otp-screen__inner">
        <div className={`otp-lock${shaking ? " is-shaking" : ""}`}>
          <div className="otp-lock__shackle" aria-hidden="true">
            <svg viewBox="0 0 320 200">
              <defs>
                <linearGradient id="otp-shackle-metal" x1="0" y1="0" x2="0.45" y2="1">
                  <stop offset="0%" stopColor="#e5e7ec" />
                  <stop offset="35%" stopColor="#a4aab6" />
                  <stop offset="62%" stopColor="#ced3db" />
                  <stop offset="100%" stopColor="#8c929e" />
                </linearGradient>
              </defs>
              <path
                className="shackle-path shackle-path--metal"
                d={shacklePath}
                stroke="url(#otp-shackle-metal)"
              />
              <path className="shackle-path shackle-path--green" d={shacklePath} stroke="#3ddc97" />
              <path className="shackle-path shackle-path--red" d={shacklePath} stroke="#ff6b6b" />
            </svg>
          </div>

          <div className="otp-lock__body">
            <span className="screw screw--tl" />
            <span className="screw screw--tr" />
            <span className="screw screw--bl" />
            <span className="screw screw--br" />

            <div className="otp-reels">
              {reels.map((reel, index) => (
                <div
                  key={index}
                  className={`reel${index === code.length && phase === "idle" ? " is-active" : ""}${
                    index < code.length ? " is-filled" : ""
                  }`}
                >
                  <div className="reel__window">
                    <div
                      key={reel.spin}
                      className={`reel__strip${reel.strip.length > 1 ? " is-spinning" : ""}`}
                      style={{ "--shift": reel.shift, animationDelay: `${index * 70}ms` } as CSSProperties}
                    >
                      {reel.strip.map((digit, i) => (
                        <span key={i}>{digit}</span>
                      ))}
                    </div>
                    <span className="reel__shade" />
                    <span className="reel__bar" />
                  </div>
                  <span className={`reel__dot${index < code.length ? " is-lit" : ""}`} />
                </div>
              ))}
            </div>

            <p className="otp-lock__label">
              {phase === "success" ? "ACCESS GRANTED" : "ENTER THE 8-DIGIT CODE"}
            </p>

            {phase === "success" && (
              <div className="burst" aria-hidden="true">
                <span className="burst__ring" />
                <span className="burst__ray burst__ray--tl" />
                <span className="burst__ray burst__ray--tr" />
                <span className="burst__ray burst__ray--bl" />
                <span className="burst__ray burst__ray--br" />
                {PARTICLES.map((particle, index) => (
                  <span
                    key={index}
                    className="burst__particle"
                    style={
                      {
                        "--tx": `${particle.x}px`,
                        "--ty": `${particle.y}px`,
                        animationDelay: `${index * 45}ms`,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <input
        ref={inputRef}
        className="otp-hidden-input"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        aria-label="Código de acceso de 8 dígitos"
        value={code}
        onChange={onInputChange}
      />
    </div>
  );
}
