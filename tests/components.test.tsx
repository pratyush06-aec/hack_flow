import { describe, it, expect } from "vitest";
import React from "react";
import { Email, render, validate } from "@hyper-elements/react";
import { sampleEventConfig } from "@/data/sample-event";
import {
  EventHeader,
  EventFooter,
  Badge,
  ProfileCard,
  ScheduleCard,
  SponsorGrid,
} from "@/components/common";

describe("Shared Atomic Components Rendering", () => {
  it("renders EventHeader within Email root cleanly", async () => {
    const el = (
      <Email>
        <EventHeader
          meta={sampleEventConfig.meta}
          dates={sampleEventConfig.dates}
          location={sampleEventConfig.location}
          subtitle="Official Notification"
        />
      </Email>
    );

    const res = await render(el);
    expect(res.html).toContain(sampleEventConfig.meta.name);
    expect(res.html).toContain(sampleEventConfig.dates.displayDate);
    expect(res.text).toContain(sampleEventConfig.meta.name);
  });

  it("renders EventFooter within Email root with accessible links", async () => {
    const el = (
      <Email>
        <EventFooter meta={sampleEventConfig.meta} />
      </Email>
    );

    const res = await render(el);
    expect(res.html).toContain(sampleEventConfig.meta.organizerName);
    expect(res.html).toContain(sampleEventConfig.meta.organizerEmail);
    expect(res.text).toContain(sampleEventConfig.meta.organizerEmail);
  });

  it("renders ProfileCard for a Judge without validation errors", async () => {
    const judge = sampleEventConfig.stakeholders.judges[0];
    const el = (
      <Email>
        <ProfileCard person={judge} roleType="judge" />
      </Email>
    );

    const res = await render(el);
    expect(res.html).toContain(judge.name);
    expect(res.html).toContain(judge.company);
    expect(res.text).toContain(judge.name);

    const validation = validate(el);
    expect(validation.valid).toBe(true);
  });

  it("renders ScheduleCard with time and title", async () => {
    const scheduleItem = sampleEventConfig.schedule[0];
    const el = (
      <Email>
        <ScheduleCard item={scheduleItem} />
      </Email>
    );

    const res = await render(el);
    expect(res.text).toContain(scheduleItem.title);
    expect(res.html).toContain(scheduleItem.time);
  });

  it("renders SponsorGrid grouped by tier", async () => {
    const el = (
      <Email>
        <SponsorGrid sponsors={sampleEventConfig.sponsors} />
      </Email>
    );

    const res = await render(el);
    expect(res.html).toContain("Title Partner");
    expect(res.html).toContain(sampleEventConfig.sponsors[0].name);
  });
});
