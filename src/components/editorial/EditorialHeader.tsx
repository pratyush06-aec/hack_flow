import { Section, Html } from "@hyper-elements/react";
import type { EventMeta, EventDates } from "@/config/types";

export interface EditorialHeaderProps {
  meta: EventMeta;
  dates?: EventDates;
  registrationUrl?: string;
}

/**
 * EditorialHeader: Swiss modernist broadsheet masthead.
 * Inspired by Lenbachhaus: Massive bold wordmark, clean registration CTA, hairline rules.
 * Responsive:
 * - Desktop: Clean broadsheet bar with REGISTER NOW button and horizontal navigation links.
 * - Mobile: Three small bars icon (hamburger menu ☰) containing all navbar options and the REGISTER NOW button.
 */
export function EditorialHeader({ registrationUrl = "#register" }: EditorialHeaderProps) {
  return (
    <Section
      style={{
        padding: [24, 32, 16, 32],
        backgroundColor: "#FFFFFF",
        gap: 0,
      }}
    >
      <Html
        html={`
          <style>
            .masthead-wrapper {
              width: 100%;
              font-family: 'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif;
            }
            .masthead-top {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding-bottom: 16px;
            }
            .masthead-logo {
              font-size: 48px;
              font-weight: 800;
              letter-spacing: -2px;
              line-height: 1.0;
              color: #111111;
              margin: 0;
            }
            .desktop-register-btn {
              background-color: #111111;
              color: #FFFFFF;
              padding: 10px 22px;
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 1.5px;
              text-decoration: none;
              display: inline-block;
              transition: background-color 0.15s ease;
            }
            .desktop-register-btn:hover {
              background-color: #333333;
            }
            .masthead-divider {
              border: none;
              border-top: 1px solid #111111;
              margin: 0 0 16px 0;
            }
            .desktop-nav-bar {
              display: flex;
              justify-content: space-between;
              align-items: center;
              width: 100%;
            }
            .desktop-nav-link {
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 1.5px;
              color: #111111;
              text-decoration: none;
              transition: color 0.15s ease;
            }
            .desktop-nav-link:hover {
              color: #C53B2C;
            }

            /* Three Small Bars Hamburger Menu (Mobile Navigation) */
            .mobile-nav-details {
              display: none;
              position: relative;
            }
            .hamburger-button {
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              width: 28px;
              height: 20px;
              cursor: pointer;
              list-style: none;
              user-select: none;
              padding: 2px 0;
            }
            .hamburger-button::-webkit-details-marker {
              display: none;
            }
            .hamburger-bar {
              display: block;
              width: 100%;
              height: 2.5px;
              background-color: #111111;
              transition: transform 0.25s ease, opacity 0.2s ease;
            }
            .mobile-nav-details[open] .hamburger-bar:nth-child(1) {
              transform: translateY(6px) rotate(45deg);
            }
            .mobile-nav-details[open] .hamburger-bar:nth-child(2) {
              opacity: 0;
            }
            .mobile-nav-details[open] .hamburger-bar:nth-child(3) {
              transform: translateY(-6px) rotate(-45deg);
            }
            .mobile-nav-dropdown {
              position: absolute;
              right: 0;
              top: calc(100% + 14px);
              width: 250px;
              background-color: #FFFFFF;
              border: 1px solid #111111;
              box-shadow: 0 12px 32px rgba(0,0,0,0.12);
              padding: 16px 20px;
              z-index: 9999;
              display: flex;
              flex-direction: column;
              gap: 12px;
            }
            .mobile-nav-item {
              font-size: 12px;
              font-weight: 700;
              letter-spacing: 1.5px;
              color: #111111;
              text-decoration: none;
              padding: 8px 0;
              border-bottom: 1px solid #EAEAE5;
              transition: color 0.15s ease;
            }
            .mobile-nav-item:hover {
              color: #C53B2C;
            }
            .mobile-register-btn {
              background-color: #111111;
              color: #FFFFFF;
              padding: 12px 16px;
              font-size: 11px;
              font-weight: 700;
              letter-spacing: 1.5px;
              text-align: center;
              text-decoration: none;
              margin-top: 6px;
              transition: background-color 0.15s ease;
            }
            .mobile-register-btn:hover {
              background-color: #333333;
            }

            @media (max-width: 768px) {
              .masthead-logo {
                font-size: 32px;
                letter-spacing: -1px;
              }
              .desktop-register-btn {
                display: none !important;
              }
              .masthead-divider {
                display: none !important;
              }
              .desktop-nav-bar {
                display: none !important;
              }
              .mobile-nav-details {
                display: block !important;
              }
            }
          </style>

          <header class="masthead-wrapper">
            <div class="masthead-top">
              <h1 class="masthead-logo">HACKFLOW.</h1>

              <!-- Desktop Register CTA -->
              <a href="${registrationUrl}" class="desktop-register-btn">
                REGISTER NOW →
              </a>

              <!-- Mobile Three Small Bars Hamburger Menu -->
              <details class="mobile-nav-details">
                <summary class="hamburger-button" aria-label="Open Navigation Menu">
                  <span class="hamburger-bar"></span>
                  <span class="hamburger-bar"></span>
                  <span class="hamburger-bar"></span>
                </summary>
                <nav class="mobile-nav-dropdown">
                  <a href="#about" class="mobile-nav-item">ABOUT</a>
                  <a href="#numbers" class="mobile-nav-item">NUMBERS</a>
                  <a href="#tracks" class="mobile-nav-item">TRACKS</a>
                  <a href="#schedule" class="mobile-nav-item">SCHEDULE</a>
                  <a href="#speakers" class="mobile-nav-item">SPEAKERS</a>
                  <a href="#sponsors" class="mobile-nav-item">SPONSORS</a>
                  <a href="#faq" class="mobile-nav-item">FAQ</a>
                  <a href="${registrationUrl}" class="mobile-register-btn">
                    REGISTER NOW →
                  </a>
                </nav>
              </details>
            </div>

            <!-- Desktop Hairline Divider -->
            <hr class="masthead-divider" />

            <!-- Desktop Horizontal Navigation Links -->
            <nav class="desktop-nav-bar">
              <a href="#about" class="desktop-nav-link">ABOUT</a>
              <a href="#numbers" class="desktop-nav-link">NUMBERS</a>
              <a href="#tracks" class="desktop-nav-link">TRACKS</a>
              <a href="#schedule" class="desktop-nav-link">SCHEDULE</a>
              <a href="#speakers" class="desktop-nav-link">SPEAKERS</a>
              <a href="#sponsors" class="desktop-nav-link">SPONSORS</a>
              <a href="#faq" class="desktop-nav-link">FAQ</a>
            </nav>
          </header>
        `}
      />
    </Section>
  );
}
