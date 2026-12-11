import { u as o, j as e } from "./components-BdJai906.js";
import { g as l, B as r } from "./Button-D3jt3EHI.js";
import "./rive-DN8nxF7J.js";
import "./constants-WbGUssu_.js";
const c = "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/404image.jpg?v=1765299411",
  n = {
    404: { roman: "CDIV", message: "This page doesn't exist, unless you believe it does." },
    500: { roman: "D", message: "Something went wrong. Go back and try again." },
  };
function g({ error: s }) {
  const i = o(),
    t = l(i.pathname),
    a = n[s.status] || n[500];
  return (
    <div className="relative w-full min-h-dvh overflow-y-auto bg-[#171716]">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: `url(${c})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="relative flex flex-col min-h-dvh">
        <div className="flex-1 flex items-center justify-center pt-[30%] md:pt-[15%]">
          <span className="text-light font-cigars text-90 md:text-180 font-normal leading-[0.9] tracking-[-0.06em] text-center">
            {a.roman}
          </span>
        </div>
        <div className="shrink-0 flex flex-col items-center px-6 pb-20">
          <div className="flex flex-col items-center w-full max-w-[calc(100%-20px)] md:max-w-[33.33%]">
            <span className="sr-only">
              {"Error "}
              {s.status}
            </span>
            <h1 className="text-light text-center font-cigars text-narrative-3 font-normal">{a.message}</h1>
            {e.jsx(r, {
              as: "a",
              href: `/${t ? t + "/" : ""}editions/winter2026`,
              variant: "secondary",
              icon: "outbound",
              className: "mt-12",
              children: "Back to Editions",
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
export { g as default };
