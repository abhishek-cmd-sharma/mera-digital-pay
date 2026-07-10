const fs = require('fs');

let content = fs.readFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', 'utf8');

const oldSidebarLogic = `{sidebarGroups.map((g) => (
              <div key={g.label}>
                <button
                  onClick={() => setOpenGroup(openGroup === g.label ? null : g.label)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-sidebar-accent text-sm transition-colors"
                >
                  <g.icon className="h-4 w-4 flex-shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left truncate">{g.label}</span>
                      <ChevronDown
                        className={\`h-4 w-4 transition-transform \${openGroup === g.label ? "rotate-180" : ""}\`}
                      />
                    </>
                  )}
                </button>
                {!collapsed && openGroup === g.label && (
                  <div className="ml-9 mt-1 mb-2 space-y-0.5 border-l border-sidebar-border pl-3">
                    {g.items.map((it) => (
                      <button
                        key={it}
                        onClick={() => setActive(it)}
                        className={\`block w-full text-left text-xs py-1.5 px-2 rounded transition-colors \${
                          active === it
                            ? "bg-accent text-accent-foreground"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent"
                        }\`}
                      >
                        {it}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}`;

const newSidebarLogic = `{sidebarGroups.map((g) => {
              const isSingleItem = g.items.length === 1;
              const isActive = isSingleItem && active === g.items[0];

              return (
                <div key={g.label}>
                  <button
                    onClick={() => {
                      if (isSingleItem) {
                        setActive(g.items[0]);
                      } else {
                        setOpenGroup(openGroup === g.label ? null : g.label);
                      }
                    }}
                    className={\`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors \${
                      isActive ? "bg-accent text-accent-foreground" : "hover:bg-sidebar-accent"
                    }\`}
                  >
                    <g.icon className="h-4 w-4 flex-shrink-0" />
                    {!collapsed && (
                      <>
                        <span className="flex-1 text-left truncate">{g.label}</span>
                        {!isSingleItem && (
                          <ChevronDown
                            className={\`h-4 w-4 transition-transform \${openGroup === g.label ? "rotate-180" : ""}\`}
                          />
                        )}
                      </>
                    )}
                  </button>
                  {!collapsed && !isSingleItem && openGroup === g.label && (
                    <div className="ml-9 mt-1 mb-2 space-y-0.5 border-l border-sidebar-border pl-3">
                      {g.items.map((it) => (
                        <button
                          key={it}
                          onClick={() => setActive(it)}
                          className={\`block w-full text-left text-xs py-1.5 px-2 rounded transition-colors \${
                            active === it
                              ? "bg-accent text-accent-foreground"
                              : "text-sidebar-foreground/80 hover:bg-sidebar-accent"
                          }\`}
                        >
                          {it}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}`;

content = content.replace(oldSidebarLogic, newSidebarLogic);

fs.writeFileSync('d:/meradigitalapp/apipanel/src/routes/index.tsx', content);
console.log("Sidebar patched in index.tsx");
