import styled from "styled-components/native";

export const LineBreak = styled.View<{ size?: number }>`
  padding: ${({ size }) => (size || 1) * 20}px;
`;
