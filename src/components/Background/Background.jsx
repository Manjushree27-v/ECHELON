import "./Background.css";
import PCB from "./PCB";

export default function Background() {
  return (
    <div className="background">

      <div className="grid"></div>

      <PCB />

      <div className="glow glow1"></div>

      <div className="glow glow2"></div>

    </div>
  );
}