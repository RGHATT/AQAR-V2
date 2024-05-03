import { Icon } from "@rneui/base";
import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, PanResponder } from "react-native";
import RangeSlider from "rn-range-slider";
import tailwind from "twrnc";

interface ICustomRangeSliderProps {
  step: number;
  minRange: number;
  start: number;
  end: number;
  lowValue: number;
  highValue: number;
  setLowValue: (value: number) => void;
  setHighValue: (value: number) => void;
  label: string;
}

const CustomRangeSlider = ({
  start,
  end,
  step,
  minRange,
  lowValue,
  highValue,
  setLowValue,
  setHighValue,
  label,
}: ICustomRangeSliderProps) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleValueChange = (low: number, high: number, byUser: boolean) => {
    if (!byUser) return;
    if (low !== lowValue) setLowValue(low);
    if (high !== highValue) setHighValue(high);
  };

  const renderThumb = (left: string) => {
    return (
      <View style={tailwind`flex-col items-center`}>
        {left === "low" ? (
          isPressed ? (
            <View
              style={tailwind`flex justify-center rounded absolute w-15 h-6 bg-[#4CBB17] bottom-6.3 `}
            >
              <Text style={tailwind`text-white font-bold text-center `}>
                {left === "low" ? lowValue : highValue}
              </Text>
            </View>
          ) : (
            <></>
          )
        ) : (
          <View
            style={tailwind`flex justify-center rounded absolute w-15 h-6 bg-[#4CBB17] bottom-6.3 `}
          >
            <Text style={tailwind`text-white font-bold text-center `}>
              {left === "low" ? lowValue : highValue}
            </Text>
          </View>
        )}

        <View
          style={[
            tailwind`w-6 h-6 rounded-full border-4 border-[#4CBB17] bg-white`,
          ]}
        />
      </View>
    );
  };

  const renderRail = () => {
    return (
      <View
        style={{
          flex: 1,
          height: 5,
          borderRadius: 5,
          backgroundColor: "#90EE90",
        }}
      />
    );
  };

  const renderRailSelected = () => {
    return (
      <View
        style={{
          height: 5,
          borderRadius: 5,
          backgroundColor: "#90EE90",
        }}
      />
    );
  };

  return (
    <View style={tailwind`flex-col h-24`}>
      <View style={tailwind`flex-col w-6/12 items-center`}>
        <Text style={tailwind`font-bold text-base pl-4`}>{label} </Text>
      </View>
      <View style={tailwind`pt-6`}>
        <RangeSlider
          onSliderTouchStart={() => {
            setIsPressed(true);
          }}
          onSliderTouchEnd={() => setIsPressed(false)}
          style={{ width: 300, height: 80 }}
          disableRange={false}
          min={start}
          max={end}
          step={step}
          minRange={minRange}
          onValueChanged={(low, high, byUser) =>
            handleValueChange(low, high, byUser)
          }
          renderThumb={renderThumb}
          renderRail={renderRail}
          renderRailSelected={renderRailSelected}
        />
      </View>
    </View>
  );
};

export default CustomRangeSlider;
