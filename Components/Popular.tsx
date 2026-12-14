"use client";

import React from "react";
import passesData from "../data/passes.json";

const WHATSAPP_NUMBER = "919638770089";

function makeWhatsAppLink(passName: string, variantName: string, price: number) {
  const text = `Hello, I would like to purchase *${passName}* - *${variantName}* for INR ${price}. Please share payment/details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function Popular() {
  const passes = (passesData as any).passes || [];

  return (
    <section className="w-full bg-black text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-6">Available Passes</h2>

        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
          {passes.map((p: any) => (
            <article key={p.id} className="min-w-[300px] w-80 bg-card rounded-xl overflow-hidden shadow-lg">
              <div className="relative h-44 w-full">
                <img src={p.thumbnail} alt={p.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>

              <div className="p-4">
                <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                <p className="text-sm text-muted mt-1">Starting at INR {p.basePrice}</p>

                <div className="mt-3 space-y-3">
                  {p.variants.map((v: any, idx: number) => (
                    <div key={idx} className="border border-white/6 rounded-md p-3 bg-secondary">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium text-white">{v.name}</div>
                          <div className="text-sm text-muted">INR {v.price}</div>
                        </div>
                        <a
                          href={makeWhatsAppLink(p.name, v.name, v.price)}
                          target="_blank"
                          rel="noreferrer"
                          className="ml-4 inline-block bg-primary text-primary-foreground px-3 py-1 rounded-md"
                        >
                          Buy
                        </a>
                      </div>

                      <div className="mt-2 text-sm text-muted">
                        <ul className="list-disc pl-4">
                          {String(v.perks || "").split('\n').map((line: string, i: number) => (
                            <li key={i}>{line.replace(/^-\s?/, "")}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
