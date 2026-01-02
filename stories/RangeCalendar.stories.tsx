import { Meta } from "@storybook/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import {
  Button,
  CalendarCell,
  CalendarGrid,
  Heading,
} from "react-aria-components";
import { RangeCalendar } from "../src/RangeCalendar";

const meta: Meta<typeof RangeCalendar> = {
  component: RangeCalendar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;

export const Example = (args: any) => (
  <>
    <h1>RangeCalendar from the tailwind-starter</h1>
    <RangeCalendar aria-label="Trip dates" {...args} />
    <br />
    <hr />
    <br />
    <h1>RangeCalendar as showns in the documentation</h1>
    <RangeCalendar
      {...args}
      aria-label="Trip dates"
      visibleDuration={{ months: 4 }}
    >
      {({ state }) =>
        [...Array(4).keys()].map((i) => (
          <div key={i} style={{ flex: 1 }}>
            <header style={{ minHeight: 32 }}>
              {i === 0 && (
                <Button slot="previous">
                  <ChevronLeft />
                </Button>
              )}
              <Heading>{args.visibleDuration.months}</Heading>
              {i === 3 && (
                <Button slot="next">
                  <ChevronRight />
                </Button>
              )}
            </header>
            <CalendarGrid offset={{ months: i }}>
              {(date) => <CalendarCell date={date} />}
            </CalendarGrid>
          </div>
        ))
      }
    </RangeCalendar>
  </>
);
