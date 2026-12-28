import { describe, expect, it } from "vitest";
import { creatorCouponCombinesWith } from "@/domain";

describe("soma do cupom de creator (D-COUPONSTACK)", () => {
  it("Botanika: soma com kit e frete, nunca com outro cupom de pedido (nem de creator)", () => {
    expect(creatorCouponCombinesWith("botanika")).toEqual({ orderDiscounts: false, productDiscounts: true, shippingDiscounts: true });
  });

  it("outras marcas: continua somando com pedido, produto e frete", () => {
    for (const slug of ["vermefree", "revita", "shoty"])
      expect(creatorCouponCombinesWith(slug)).toEqual({ orderDiscounts: true, productDiscounts: true, shippingDiscounts: true });
  });
});
