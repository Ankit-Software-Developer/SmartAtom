import Badge from "./Badge";
import Button from "./Button";

export default function DeviceCard({ device, onToggle }) {
  const isOn = device.state === "ON";
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-medium">{device.name}</div>
          <div className="mt-1 text-xs text-zinc-400">
            {device.location} • {device.type}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Badge tone={isOn ? "good" : "neutral"}>{isOn ? "ON" : "OFF"}</Badge>
            {device.powerW ? (
              <Badge tone="info">{device.powerW}W</Badge>
            ) : null}
            {device.forgottenOn ? (
              <Badge tone="warn">Forgotten ON</Badge>
            ) : null}
          </div>
        </div>

        <Button
          variant={isOn ? "danger" : "primary"}
          onClick={() => onToggle(device.id)}
          className="min-w-[92px]"
        >
          {isOn ? "Turn OFF" : "Turn ON"}
        </Button>
      </div>
    </div>
  );
}
