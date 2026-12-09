'use client';

import styled from 'styled-components';

const PremiumButton = () => {
  return (
    <StyledWrapper>
      <button className="Btn"></button>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .Btn {
    width: 100%; /* Card ki width ke hisaab se full width */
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
    content: 'TRY PREMIUM'; /* Text */
    font-weight: 700;
    font-size: 13px;
    letter-spacing: 0.5px;
    color: #77530a; /* Dark gold text for white background */
    display: flex;
    align-items: center;
    justify-content: center;
    width: 98%;
    height: 90%;
    border-radius: 18px;
    transition-duration: 1s;
    background-color: #ffffff; /* White inner background */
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

export default PremiumButton;
