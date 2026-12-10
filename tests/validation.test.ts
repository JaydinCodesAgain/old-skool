import test from "node:test";
import assert from "node:assert/strict";
import {
  learnerApplicationSchema,
  contactPhoneSchema,
  serviceQuoteSchema,
  partnerEnquirySchema,
  generalContactSchema,
  resolveSubsidiaryPillar,
} from "../src/lib/validation.ts";

test("learnerApplicationSchema accepts valid adult application", () => {
  const result = learnerApplicationSchema.safeParse({
    type: "learner",
    fullName: "Sipho Ndlovu",
    phone: "082 555 1234",
    localArea: "Bellville",
    gradePassed: "Matric / Grade 12",
    trackOfInterest: "Business Dev & Work Readiness",
    isUnder18: false,
    popiaConsent: true,
    website: "",
  });
  assert.equal(result.success, true);
});

test("learnerApplicationSchema requires guardian name, phone, and consent when under 18", () => {
  const missingGuardian = learnerApplicationSchema.safeParse({
    type: "learner",
    fullName: "Amina Jacobs",
    phone: "082 444 9876",
    localArea: "Athlone",
    gradePassed: "Grade 10",
    trackOfInterest: "IT Basics & Digital Support",
    isUnder18: true,
    guardianName: "",
    guardianPhone: "",
    guardianConsent: false,
    popiaConsent: true,
    website: "",
  });
  assert.equal(missingGuardian.success, false);
  if (!missingGuardian.success) {
    const fields = missingGuardian.error.flatten().fieldErrors;
    assert.ok(fields.guardianName?.length);
    assert.ok(fields.guardianPhone?.length);
    assert.ok(fields.guardianConsent?.length);
  }

  const validMinor = learnerApplicationSchema.safeParse({
    type: "learner",
    fullName: "Amina Jacobs",
    phone: "082 444 9876",
    localArea: "Athlone",
    gradePassed: "Grade 10",
    trackOfInterest: "IT Basics & Digital Support",
    isUnder18: true,
    guardianName: "Fatima Jacobs",
    guardianPhone: "083 222 1111",
    guardianConsent: true,
    popiaConsent: true,
    website: "",
  });
  assert.equal(validMinor.success, true);
});

test("serviceQuoteSchema requires a service or meaningful notes", () => {
  const base = {
    type: "quote", fullName: "David Petersen", phone: "082 595 8175",
    pillar: "Old S Green (Greenery & Home Maintenance)", suburb: "Durbanville",
    popiaConsent: true, website: "",
  };
  assert.equal(serviceQuoteSchema.safeParse({ ...base, notes: "Full lawn cut." }).success, true);
  assert.equal(serviceQuoteSchema.safeParse({ ...base, notes: "", selectedServices: ["Lawn cutting"] }).success, true);
  assert.equal(serviceQuoteSchema.safeParse({ ...base, notes: "", selectedServices: [] }).success, false);
});

test("South African phone validation rejects alphabetic input", () => {
  for (const value of ["082 595 8175", "+27 82 595 8175", "021 555 0199"]) assert.equal(contactPhoneSchema.safeParse(value).success, true);
  for (const value of ["abcdefghij", "123", "+27 82 abc 8175"]) assert.equal(contactPhoneSchema.safeParse(value).success, false);
});

test("partnerEnquirySchema requires valid business email and phone", () => {
  const invalid = partnerEnquirySchema.safeParse({
    type: "partner",
    fullName: "Naledi Mokoena",
    role: "CSI Manager",
    companyName: "Cape Corp",
    phone: "123",
    email: "not-an-email",
    interestArea: "Sponsor & Fund R.E.A.C.H. Learners (CSI / B-BBEE)",
    notes: "We would like to sponsor a cohort of learners.",
    popiaConsent: true,
    website: "",
  });
  assert.equal(invalid.success, false);

  const valid = partnerEnquirySchema.safeParse({
    type: "partner",
    fullName: "Naledi Mokoena",
    role: "CSI Manager",
    companyName: "Cape Corp",
    phone: "021 555 0199",
    email: "naledi@capecorp.co.za",
    interestArea: "Sponsor & Fund R.E.A.C.H. Learners (CSI / B-BBEE)",
    notes: "We would like to sponsor a cohort of learners in Cape Town.",
    popiaConsent: true,
    website: "",
  });
  assert.equal(valid.success, true);
});

test("generalContactSchema validates general enquiries and POPIA consent", () => {
  const valid = generalContactSchema.safeParse({
    type: "contact",
    fullName: "Thabo Maseko",
    company: "Maseko Traders",
    email: "thabo@masekotraders.co.za",
    phone: "084 123 4567",
    enquiryType: "General Business Enquiry",
    message: "Please contact me regarding business advisory support in Cape Town.",
    popiaConsent: true,
    website: "",
  });
  assert.equal(valid.success, true);

  const noConsent = generalContactSchema.safeParse({
    type: "contact",
    fullName: "Thabo Maseko",
    email: "thabo@masekotraders.co.za",
    phone: "084 123 4567",
    enquiryType: "General Business Enquiry",
    message: "Please contact me regarding business advisory support in Cape Town.",
    popiaConsent: false,
    website: "",
  });
  assert.equal(noConsent.success, false);
});

test("resolveSubsidiaryPillar handles pillar and legacy division query params", () => {
  assert.equal(resolveSubsidiaryPillar("greenery"), "greenery");
  assert.equal(resolveSubsidiaryPillar("hopndrop"), "hopndrop");
  assert.equal(resolveSubsidiaryPillar("hop-n-drop"), "hopndrop");
  assert.equal(resolveSubsidiaryPillar("garage"), "garage");
  assert.equal(resolveSubsidiaryPillar("garage-cleaning"), "garage");
  assert.equal(resolveSubsidiaryPillar("gcwr"), "garage");
  assert.equal(resolveSubsidiaryPillar("waste"), "waste");
  assert.equal(resolveSubsidiaryPillar("waste-recycling"), "waste");
  assert.equal(resolveSubsidiaryPillar(undefined), "greenery");
});

test("repeated subsidiary parameters do not throw", () => {
  assert.equal(resolveSubsidiaryPillar(["hopndrop", "waste"]), "hopndrop");
  assert.equal(resolveSubsidiaryPillar([]), "greenery");
});

test("quote rejects unlisted divisions and impossible dates", () => {
  const base = { type: "quote", fullName: "Test Person", phone: "082 555 1234", pillar: "Old S Green (Greenery & Home Maintenance)", suburb: "Bellville", notes: "Cut the lawn", popiaConsent: true };
  assert.equal(serviceQuoteSchema.safeParse({ ...base, preferredDate: "2027-02-28" }).success, true);
  assert.equal(serviceQuoteSchema.safeParse({ ...base, preferredDate: "2027-02-30" }).success, false);
  assert.equal(serviceQuoteSchema.safeParse({ ...base, pillar: "unknown" }).success, false);
});
