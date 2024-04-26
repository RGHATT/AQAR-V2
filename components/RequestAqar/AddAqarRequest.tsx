import { View, Text, ScrollView } from "react-native";
import React from "react";
import CustomToggle from "../Input/CustomToggle";
import tailwind from "twrnc";
import RadioButton from "../Input/RadioButton";
import { SelectList } from "react-native-dropdown-select-list";
import CustomInput from "../Input/CustomInput";
import CustomButton from "../Input/CustomButton";
import {
  districtData,
  governorateData,
  municipalityData,
} from "../../components/constants";
import CustomDropDown from "../Input/CustomDropDown";
import CustomRangeSlider from "../RangeSlider/CustomRangeSlider";
import FiltersToggle from "../Input/FiltersToggle";

export default function AddRequest() {
  const [checked, setChecked] = React.useState("first");
  const [selected, setSelected] = React.useState("");
  const [hasGarage, setHasGarage] = React.useState(false);
  const [isNew, setIsNew] = React.useState(false);

  return (
    <ScrollView>
      <View style={tailwind`flex-1 flex-col w-full items-center  bg-white `}>
        <View style={tailwind`px-3 my-2 w-full`}>
          <Text style={tailwind`font-bold text-xl`}>Select Category: </Text>
        </View>
        <RadioButton
          options={[
            { label: "Apartment", value: "option1" },
            { label: "Building", value: "option2" },
            { label: "Chalets", value: "option3" },
            { label: "Villa", value: "option4" },
            { label: "Shop", value: "option5" },
            { label: "Workspace", value: "Workspace" },
          ]}
          color={"#3062C8"}
        />

        <CustomDropDown
          label="Governorate:"
          data={governorateData}
          setSelected={setSelected}
        />
        <CustomDropDown
          label="Municipality:"
          data={municipalityData}
          setSelected={setSelected}
        />
        <CustomDropDown
          label="District:"
          data={districtData}
          setSelected={setSelected}
        />
        <View style={tailwind`flex-1 items-center w-full`}>
          <CustomRangeSlider label={"Price range"} />
          <CustomRangeSlider label={"Area range"} />
          <CustomRangeSlider label={"Number of pieces"} />
          <View style={tailwind`flex-col items-center mb-6 w-full`}>
            <FiltersToggle
              title="Garage"
              optionOne="Yes"
              optionTwo="No"
              currentValue={hasGarage}
              setValue={setHasGarage}
            />
            <FiltersToggle
              title="Condition"
              optionOne="New"
              optionTwo="Used"
              currentValue={isNew}
              setValue={setIsNew}
            />
            <CustomButton
              title="Add Request"
              color="#3062C8"
              onPress={() => {
                alert("test");
              }}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
