import styled from "styled-components";

const Wrapper = styled.div`
  width: 100%;
  margin-bottom: 15px;
`;

const Box = styled.div`
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.2);
  padding: 12px;
  border-radius: 10px;
  backdrop-filter: blur(12px);

  svg {
    margin-right: 10px;
    color: #18da38;
    font-size: 20px;
  }
`;

const Input = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: white;
  font-size: 15px;
`;

export default function InputIcon({ icon, ...rest }) {
  return (
    <Wrapper>
      <Box>
        {icon}
        <Input {...rest} />
      </Box>
    </Wrapper>
  );
}
