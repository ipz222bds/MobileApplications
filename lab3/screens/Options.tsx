import React from 'react';
import { Switch } from 'react-native';
import styled from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons';
import { useAppColors } from '../contexts/AppThemeProvider';

const Wrapper = styled.View`
  flex: 1;
  background-color: ${props => props.theme.mainBg};
  padding: 20px;
  justify-content: center;
`;

const ControlCard = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: ${props => props.theme.surface};
  padding: 25px 20px;
  border-radius: 20px;
  shadow-color: #000;
  shadow-offset: 0px 4px;
  shadow-opacity: 0.05;
  shadow-radius: 10px;
  elevation: 5;
`;

const IconWrapper = styled.View`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background-color: ${props => props.theme.primaryAccent}20;
  justify-content: center;
  align-items: center;
  margin-right: 15px;
`;

const TextContent = styled.View`
  flex: 1;
`;

const OptionTitle = styled.Text`
  font-size: 18px;
  font-weight: 700;
  color: ${props => props.theme.textMain};
`;

const OptionSub = styled.Text`
  font-size: 12px;
  color: ${props => props.theme.textMuted};
  margin-top: 4px;
`;

export default function Options() {
  const { darkMode, colors, switchTheme } = useAppColors();

  return (
    <Wrapper>
      <ControlCard>
        <IconWrapper>
          <Ionicons name={darkMode ? 'moon' : 'sunny'} size={20} color={colors.primaryAccent} />
        </IconWrapper>
        <TextContent>
          <OptionTitle>Нічний режим</OptionTitle>
          <OptionSub>Змінити вигляд інтерфейсу</OptionSub>
        </TextContent>
        <Switch 
          value={darkMode} 
          onValueChange={switchTheme}
          trackColor={{ false: '#cbd5e1', true: colors.primaryAccent }}
          thumbColor={'#ffffff'}
        />
      </ControlCard>
    </Wrapper>
  );
}