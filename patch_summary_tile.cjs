const fs = require('fs');
let content = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', 'utf8');

const summaryTileReplacement = `function SummaryTile({ label, value, icon }: { label: string; value: string; icon: any }) {
  const [imgErr, setImgErr] = useState(false);
  const getUrl = (ic: any) => {
    if (typeof ic === "string") return ic;
    if (ic?.r2_key) return \`https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/\${ic.r2_key}\`;
    return ic?.url || "";
  };
  const url = getUrl(icon);
  
  const isComponent = !url && icon;
  const IconCmp = isComponent ? icon : Layers;

  return (
    <div className="flex items-center gap-3 bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-none p-3 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all cursor-pointer">
      <div className="h-12 w-12 flex-shrink-0 flex items-center justify-center">
        {!imgErr && url ? (
          <img src={url} alt={label} className="h-12 w-12 object-contain" onError={() => setImgErr(true)} />
        ) : (
          <div className="h-12 w-12 rounded-md bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center">
            <IconCmp className="h-6 w-6 text-blue-500" />
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase leading-tight text-gray-700 dark:text-foreground tracking-wide line-clamp-2">{label}</p>
        <p className="text-sm font-bold text-gray-900 dark:text-foreground mt-0.5">{value}</p>
      </div>
    </div>
  );
}`;

content = content.replace(/function SummaryTile\([\s\S]*?\}\n\n/m, summaryTileReplacement + '\n\n');
fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', content);
console.log("SummaryTile patched.");
