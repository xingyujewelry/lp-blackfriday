import { describe, expect, it } from "vitest";
import {
  WHATSAPP_GROUPS,
  resolveWhatsAppUrl,
} from "./whatsapp-config";

const bounds = WHATSAPP_GROUPS.reduce<number[]>((acc, group) => {
  const prev = acc.length ? acc[acc.length - 1] : 0;
  acc.push(prev + group.maxClicks);
  return acc;
}, []);

describe("resolveWhatsAppUrl", () => {
  it("usa o grupo 1 no primeiro clique", () => {
    const result = resolveWhatsAppUrl(1);
    expect(result.group).toBe(1);
    expect(result.url).toBe(WHATSAPP_GROUPS[0].url);
  });

  it("mantém o grupo 1 até o limite de 126", () => {
    expect(resolveWhatsAppUrl(126).group).toBe(1);
    expect(resolveWhatsAppUrl(126).url).toBe(WHATSAPP_GROUPS[0].url);
  });

  it("troca para o grupo 2 no clique 127", () => {
    const result = resolveWhatsAppUrl(127);
    expect(result.group).toBe(2);
    expect(result.url).toBe(WHATSAPP_GROUPS[1].url);
  });

  it("respeita todos os limites de troca entre grupos", () => {
    const cases = [
      { click: 1, group: 1 },
      { click: 126, group: 1 },
      { click: 127, group: 2 },
      { click: 314, group: 2 },
      { click: 315, group: 3 },
      { click: 486, group: 3 },
      { click: 487, group: 4 },
      { click: 778, group: 4 },
      { click: 5000, group: 4 },
    ];

    for (const item of cases) {
      const result = resolveWhatsAppUrl(item.click);
      expect(result.group, `click ${item.click}`).toBe(item.group);
      expect(result.url, `click ${item.click}`).toBe(
        WHATSAPP_GROUPS[item.group - 1].url,
      );
    }
  });

  it("normaliza valores inválidos para o grupo 1", () => {
    expect(resolveWhatsAppUrl(0).group).toBe(1);
    expect(resolveWhatsAppUrl(-10).group).toBe(1);
    expect(resolveWhatsAppUrl(1.9).group).toBe(1);
  });

  it("soma total dos limites bate com a configuração", () => {
    const total = WHATSAPP_GROUPS.reduce((sum, g) => sum + g.maxClicks, 0);
    expect(total).toBe(126 + 188 + 172 + 292);
    expect(bounds).toEqual([126, 314, 486, 778]);
  });

  it("expõe untilClick correto fora do último grupo", () => {
    expect(resolveWhatsAppUrl(10).untilClick).toBe(126);
    expect(resolveWhatsAppUrl(200).untilClick).toBe(314);
    expect(resolveWhatsAppUrl(400).untilClick).toBe(486);
    expect(resolveWhatsAppUrl(800).untilClick).toBeNull();
  });
});