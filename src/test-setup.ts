import "@testing-library/jest-dom/vitest"
import { cleanup } from "@testing-library/react"
import { afterEach, vi } from "vitest"

// jsdom has no ResizeObserver, which the radio group uses
vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} })

// jsdom has no IntersectionObserver, which the fade uses
vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} })

afterEach(cleanup)
