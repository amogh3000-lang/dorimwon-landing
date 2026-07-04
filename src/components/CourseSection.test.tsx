import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { courses } from "@/data/courses";
import { CourseSection } from "./CourseSection";

describe("CourseSection", () => {
  it("renders the section title", () => {
    render(<CourseSection />);
    expect(screen.getByRole("heading", { name: "차를 제대로 배우는 도림원 수업" })).toBeInTheDocument();
  });

  it("renders every course name and description", () => {
    render(<CourseSection />);
    for (const course of courses) {
      expect(screen.getByRole("heading", { name: course.name })).toBeInTheDocument();
      expect(screen.getByText(course.description)).toBeInTheDocument();
    }
  });
});
