'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import styled, { keyframes } from 'styled-components';

/* ============================================================
   TYPES
============================================================ */

interface Plan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  after: string;
  popular: boolean;
  savings?: string;
  features: string[];
}

interface PremiumButtonProps {
  onUpgrade?: (planId: string) => void;
}

/* ============================================================
   DATA
============================================================ */

const PLANS: Plan[] = [
  {
    id: 'career',
    name: 'Premium Career',
    tagline: 'Get hired and get ahead',
    price: '$0',
    period: 'for 1 month',
    after: 'then $29.99/month',
    popular: false,
    features: [
      'See who viewed your profile',
      '5 InMail credits per month',
      'Access to LinkedIn Learning',
      'Job & salary insights',
      'Applicant insights',
    ],
  },
  {
    id: 'business',
    name: 'Premium Business',
    tagline: 'Grow your business and network',
    price: '$0',
    period: 'for 1 month',
    after: 'then $59.99/month',
    popular: true,
    savings: 'Save $59.99',
    features: [
      'Everything in Premium Career',
      'Unlimited profile views',
      '15 InMail credits per month',
      'Business insights & trends',
      'Company growth data',
    ],
  },
];

/* ============================================================
   COMPONENT
============================================================ */

const PremiumButton = ({ onUpgrade }: PremiumButtonProps) => {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const handleSelect = (planId: string) => {
    setOpen(false);
    onUpgrade?.(planId);
  };

  const handleOverlayClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) setOpen(false);
  };

  const handleModalClick = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const modal =
    open && mounted
      ? createPortal(
          <Overlay onClick={handleOverlayClick}>
            <ModalFrame onClick={handleModalClick}>
              <Modal
                role="dialog"
                aria-modal="true"
                aria-label="Premium offers"
              >
                <CloseBtn
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                >
                  ✕
                </CloseBtn>

                <Header>
                  <BrandRow>
                    <LogoBadge>
                      <LogoShine aria-hidden="true" />
                      <LogoText>ni</LogoText>
                    </LogoBadge>
                    <BrandText>
                      <BrandShine aria-hidden="true" />
                      <span>Premium</span>
                    </BrandText>
                  </BrandRow>
                  <Title>Try Premium for $0</Title>
                  <Subtitle>
                    See who&apos;s viewing your profile, unlock InMail, and grow
                    your network. Cancel anytime.
                  </Subtitle>
                </Header>

                <PlansGrid>
                  {PLANS.map(plan => (
                    <PlanCard key={plan.id} $popular={plan.popular}>
                      {plan.popular && (
                        <PopularTag>
                          <Star>★</Star> MOST POPULAR
                        </PopularTag>
                      )}

                      <PlanName>{plan.name}</PlanName>
                      <PlanTag>{plan.tagline}</PlanTag>

                      <PriceRow>
                        <Price>{plan.price}</Price>
                        <Period>{plan.period}</Period>
                      </PriceRow>
                      <AfterRow>
                        <After>{plan.after}</After>
                        {plan.savings && (
                          <SavingsChip>{plan.savings}</SavingsChip>
                        )}
                      </AfterRow>

                      <Divider />

                      <FeatureList>
                        {plan.features.map(feature => (
                          <li key={feature}>
                            <Check aria-hidden="true">
                              <svg
                                viewBox="0 0 16 16"
                                width="12"
                                height="12"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M13.5 4.5L6.5 11.5L2.5 7.5"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </Check>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </FeatureList>

                      <CTA
                        type="button"
                        $popular={plan.popular}
                        onClick={() => handleSelect(plan.id)}
                      >
                        <span>Start free trial</span>
                        <Arrow aria-hidden="true">→</Arrow>
                      </CTA>
                    </PlanCard>
                  ))}
                </PlansGrid>

                <Footer>
                  Free trial only for new Premium subscribers. After the trial
                  ends, your subscription renews at the regular price. Cancel
                  anytime in Settings.
                </Footer>
              </Modal>
            </ModalFrame>
          </Overlay>,
          document.body
        )
      : null;

  return (
    <>
      <StyledWrapper>
        <button
          type="button"
          className="Btn"
          onClick={() => setOpen(true)}
          aria-label="Try Premium"
        />
      </StyledWrapper>
      {modal}
    </>
  );
};

export default PremiumButton;

/* ============================================================
   ANIMATIONS
============================================================ */

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const shine = keyframes`
  0% { transform: translateX(-120%) skewX(-20deg); }
  60%, 100% { transform: translateX(220%) skewX(-20deg); }
`;

const floatStar = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-2px) rotate(15deg); }
`;

/* loop shine for logo — runs continuously */
const logoSweep = keyframes`
  0% { transform: translateX(-150%) skewX(-20deg); opacity: 0; }
  15% { opacity: 1; }
  55% { transform: translateX(220%) skewX(-20deg); opacity: 1; }
  70%, 100% { transform: translateX(220%) skewX(-20deg); opacity: 0; }
`;

/* gold text gradient shift for "Premium" wordmark */
const goldShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

/* gold badge background shimmer */
const goldBadgeShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

/* ============================================================
   ORIGINAL GOLD BUTTON
============================================================ */

const StyledWrapper = styled.div`
  .Btn {
    width: 100%;
    height: 40px;
    border: none;
    border-radius: 20px;
    background: linear-gradient(
      to right,
      #77530a,
      #ffd277,
      #77530a,
      #77530a,
      #ffd277,
      #77530a
    );
    background-size: 250%;
    background-position: left;
    color: #77530a;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition-duration: 1s;
    overflow: hidden;
  }

  .Btn::before {
    position: absolute;
    content: 'TRY PREMIUM';
    font-weight: 700;
    font-size: 13px;
    letter-spacing: 0.5px;
    color: #77530a;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 98%;
    height: 90%;
    border-radius: 18px;
    transition-duration: 1s;
    background-color: #ffffff;
    background-size: 200%;
  }

  .Btn:hover {
    background-position: right;
    transition-duration: 1s;
  }

  .Btn:hover::before {
    background-position: right;
    transition-duration: 1s;
  }

  .Btn:active {
    transform: scale(0.97);
  }
`;

/* ============================================================
   MODAL FRAME — gold gradient outer border + hover glow
============================================================ */

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(4px);
  animation: overlayFade 0.18s ease;

  @keyframes overlayFade {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const ModalFrame = styled.div`
  position: relative;
  width: 100%;
  max-width: 720px;
  padding: 2px;
  border-radius: 14px;
  background: linear-gradient(
    135deg,
    #77530a 0%,
    #ffd277 25%,
    #77530a 50%,
    #ffd277 75%,
    #77530a 100%
  );
  background-size: 250% 250%;
  background-position: 0% 0%;
  box-shadow:
    0 12px 40px rgba(0, 0, 0, 0.25),
    0 0 0 1px rgba(119, 83, 10, 0.15);
  transition:
    background-position 0.9s ease,
    box-shadow 0.35s ease,
    transform 0.35s ease;
  animation: modalSlide 0.22s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    background-position: 100% 100%;
    box-shadow:
      0 18px 50px rgba(0, 0, 0, 0.3),
      0 0 0 1px rgba(255, 210, 119, 0.5),
      0 0 30px rgba(255, 210, 119, 0.25);
  }

  @keyframes modalSlide {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.985);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
`;

const Modal = styled.div`
  position: relative;
  width: 100%;
  max-height: calc(90vh - 4px);
  overflow-y: auto;
  background: #ffffff;
  border-radius: 12px;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue',
    Arial, sans-serif;
  color: rgba(0, 0, 0, 0.9);
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  font-size: 16px;
  line-height: 1;
  color: rgba(0, 0, 0, 0.6);
  background: transparent;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    transform 0.2s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.08);
    color: rgba(0, 0, 0, 0.9);
    transform: rotate(90deg);
  }
`;

const Header = styled.div`
  padding: 28px 28px 8px;
  background: linear-gradient(
    180deg,
    rgba(10, 102, 194, 0.04) 0%,
    rgba(255, 255, 255, 0) 100%
  );
  border-radius: 12px 12px 0 0;
`;

const BrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
`;

/* ---------- LOGO "ni" — GOLDEN badge with continuous shine ---------- */
const LogoBadge = styled.span`
  position: relative;
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  /* golden gradient background (shimmers slowly) */
  background: linear-gradient(
    135deg,
    #77530a 0%,
    #ffd277 30%,
    #c99a3d 50%,
    #ffd277 70%,
    #77530a 100%
  );
  background-size: 220% 220%;
  background-position: 0% 50%;
  color: #1b1408; /* dark brown text for contrast on gold */
  font-size: 13px;
  font-weight: 800;
  border-radius: 5px;
  letter-spacing: -0.5px;
  overflow: hidden;
  box-shadow:
    0 2px 8px rgba(119, 83, 10, 0.35),
    inset 0 0 0 1px rgba(255, 240, 200, 0.55),
    inset 0 -1px 2px rgba(0, 0, 0, 0.15);
  transition:
    box-shadow 0.3s ease,
    transform 0.3s ease;
  animation: ${goldBadgeShift} 6s ease-in-out infinite;

  &:hover {
    transform: scale(1.06);
    box-shadow:
      0 4px 14px rgba(119, 83, 10, 0.45),
      0 0 0 2px rgba(255, 210, 119, 0.55),
      0 0 14px rgba(255, 210, 119, 0.6);
  }
`;

/* white-gold shine bar sweeping across the golden badge */
const LogoShine = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  width: 45%;
  height: 100%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.85) 40%,
    rgba(255, 255, 255, 1) 50%,
    rgba(255, 255, 255, 0.85) 60%,
    rgba(255, 255, 255, 0) 100%
  );
  transform: translateX(-150%) skewX(-20deg);
  pointer-events: none;
  animation: ${logoSweep} 2.6s ease-in-out infinite;
  mix-blend-mode: overlay;
`;

const LogoText = styled.span`
  position: relative;
  z-index: 1;
  text-shadow: 0 1px 0 rgba(255, 240, 200, 0.5);
`;

/* ---------- "Premium" wordmark with gold gradient shimmer ---------- */
const BrandText = styled.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.3px;
  overflow: hidden;
  padding: 1px 2px;
  border-radius: 4px;

  & > span {
    background: linear-gradient(
      90deg,
      #77530a 0%,
      #ffd277 30%,
      #c99a3d 50%,
      #ffd277 70%,
      #77530a 100%
    );
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: ${goldShift} 4s ease-in-out infinite;
  }
`;

/* shine sweep across the "Premium" word */
const BrandShine = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  width: 40%;
  height: 100%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 210, 119, 0.65) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  transform: translateX(-150%) skewX(-20deg);
  pointer-events: none;
  animation: ${logoSweep} 3.4s ease-in-out infinite;
  animation-delay: 0.4s;
  mix-blend-mode: overlay;
`;

const Title = styled.h2`
  margin: 0 0 6px;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
  color: rgba(0, 0, 0, 0.9);

  @media (max-width: 520px) {
    font-size: 20px;
  }
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: rgba(0, 0, 0, 0.6);
`;

const PlansGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding: 20px 28px 0;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const PlanCard = styled.div<{ $popular: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 22px 20px 20px;
  border-radius: 10px;
  background: ${({ $popular }) =>
    $popular ? 'linear-gradient(180deg, #ffffff 0%, #f7fbff 100%)' : '#ffffff'};
  border: ${({ $popular }) =>
    $popular ? '2px solid #0a66c2' : '1px solid #e0e0e0'};
  box-shadow: ${({ $popular }) =>
    $popular
      ? '0 4px 16px rgba(10, 102, 194, 0.12)'
      : '0 1px 3px rgba(0, 0, 0, 0.04)'};
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ $popular }) => ($popular ? '#004182' : '#ffd277')};
    box-shadow: ${({ $popular }) =>
      $popular
        ? '0 12px 28px rgba(10, 102, 194, 0.22), 0 0 0 4px rgba(10, 102, 194, 0.06)'
        : '0 12px 28px rgba(255, 210, 119, 0.28), 0 0 0 4px rgba(255, 210, 119, 0.14)'};
  }
`;

const PopularTag = styled.span`
  position: absolute;
  top: -11px;
  left: 16px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: #1b1408;
  background: linear-gradient(90deg, #77530a 0%, #ffd277 50%, #77530a 100%);
  background-size: 200% auto;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(119, 83, 10, 0.3);
  animation: ${shimmer} 3s linear infinite;
`;

const Star = styled.span`
  display: inline-block;
  font-size: 10px;
  animation: ${floatStar} 2s ease-in-out infinite;
`;

const PlanName = styled.h3`
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.9);
`;

const PlanTag = styled.p`
  margin: 0 0 16px;
  font-size: 13px;
  line-height: 1.4;
  color: rgba(0, 0, 0, 0.6);
`;

const PriceRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
`;

const Price = styled.span`
  font-size: 30px;
  font-weight: 700;
  line-height: 1;
  color: rgba(0, 0, 0, 0.9);
  letter-spacing: -0.5px;
`;

const Period = styled.span`
  font-size: 13px;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.6);
`;

const AfterRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
  flex-wrap: wrap;
`;

const After = styled.span`
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
`;

const SavingsChip = styled.span`
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  color: #1b1408;
  background: linear-gradient(135deg, #ffd277, #c99a3d);
  border-radius: 10px;
  letter-spacing: 0.3px;
`;

const Divider = styled.hr`
  margin: 16px 0;
  border: none;
  border-top: 1px solid #e0e0e0;
`;

const FeatureList = styled.ul`
  list-style: none;
  margin: 0 0 20px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
  flex: 1;

  li {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    font-size: 13px;
    line-height: 1.45;
    color: rgba(0, 0, 0, 0.78);
  }
`;

const Check = styled.span`
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  display: inline-grid;
  place-items: center;
  color: #0a66c2;
  background: #eaf3fb;
  border-radius: 50%;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;

  li:hover & {
    background: #0a66c2;
    color: #ffffff;
    transform: scale(1.1);
  }
`;

const CTA = styled.button<{ $popular: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 11px 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 24px;
  overflow: hidden;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease,
    transform 0.15s ease,
    box-shadow 0.2s ease;
  color: ${({ $popular }) => ($popular ? '#ffffff' : '#0a66c2')};
  background: ${({ $popular }) =>
    $popular ? 'linear-gradient(135deg, #0a66c2 0%, #004182 100%)' : '#ffffff'};
  border: ${({ $popular }) =>
    $popular ? '1px solid #004182' : '1px solid #0a66c2'};
  box-shadow: ${({ $popular }) =>
    $popular ? '0 4px 12px rgba(10, 102, 194, 0.3)' : 'none'};

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 40%;
    height: 100%;
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.45) 50%,
      rgba(255, 255, 255, 0) 100%
    );
    transform: translateX(-120%) skewX(-20deg);
    pointer-events: none;
  }

  &:hover::before {
    animation: ${shine} 0.7s ease-out;
  }

  &:hover {
    transform: translateY(-1px);
    color: ${({ $popular }) => ($popular ? '#ffffff' : '#004182')};
    background: ${({ $popular }) =>
      $popular
        ? 'linear-gradient(135deg, #004182 0%, #00294d 100%)'
        : '#eaf3fb'};
    border-color: #004182;
    box-shadow: ${({ $popular }) =>
      $popular
        ? '0 8px 20px rgba(10, 102, 194, 0.4)'
        : '0 4px 12px rgba(10, 102, 194, 0.15)'};
  }

  &:active {
    transform: translateY(0) scale(0.99);
  }
`;

const Arrow = styled.span`
  display: inline-block;
  transition: transform 0.2s ease;
  font-size: 15px;

  ${CTA}:hover & {
    transform: translateX(3px);
  }
`;

const Footer = styled.p`
  margin: 0;
  padding: 20px 28px 24px;
  font-size: 11px;
  line-height: 1.5;
  color: rgba(0, 0, 0, 0.45);
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
`;

const LockIcon = styled.span`
  font-size: 11px;
  opacity: 0.7;
`;
