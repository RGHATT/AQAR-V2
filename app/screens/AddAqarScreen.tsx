import { View, ScrollView, Text, Switch } from "react-native";
import RadioButton from "../../components/Input/RadioButton";
import * as React from "react";
import tailwind from "twrnc";
import ImagePickerButton from "../../components/Input/ImagePickerButton";
import CustomInput from "../../components/Input/CustomInput";
import CustomButton from "../../components/Input/CustomButton";
import { SelectList } from "react-native-dropdown-select-list";
import CustomToggle from "../../components/Input/CustomToggle";
import { districtData, governorateData, municipalityData } from "../../components/constants";

const AddAqarScreen = () => {
  const [checked, setChecked] = React.useState("first");
  const [selected, setSelected] = React.useState("");
  const [hasGarage, sethasGarage] = React.useState(false);
  const [isNew, setisNew] = React.useState(false);



  return (
    <ScrollView>
      <View style={tailwind`flex-1 flex-col w-full items-center  bg-white `}>
        <View
          style={tailwind`flex-1 flex-row justify-around mt-8 flex-wrap w-full bg-white`}
        >
          <ImagePickerButton />
          <ImagePickerButton />
          <ImagePickerButton />
          <ImagePickerButton />
          <ImagePickerButton />
          <ImagePickerButton />
        </View>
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
        <View
          style={tailwind`flex flex-row my-2 justify-start w-10/12 items-center`}
        >
          <Text style={tailwind`w-27 text-center font-bold text-lg`}>
            Governorate:
          </Text>
          <View style={tailwind` w-40`}>
            <SelectList
              setSelected={(val: any) => setSelected(val)}
              data={governorateData}
              save="value"
            />
          </View>
        </View>
        <View
          style={tailwind`flex flex-row my-2 justify-start w-10/12 items-center`}
        >
          <Text style={tailwind`w-27 text-center font-bold text-lg`}>
            Municipality:
          </Text>
          <View style={tailwind` w-40`}>
            <SelectList
              setSelected={(val: any) => setSelected(val)}
              data={municipalityData}
              save="value"
            />
          </View>
        </View>
        <View
          style={tailwind`flex flex-row my-2  justify-start w-10/12 items-center`}
        >
          <Text style={tailwind`w-27 text-center font-bold text-lg `}>
            District:
          </Text>
          <View style={tailwind` w-40`}>
            <SelectList
              setSelected={(val: any) => setSelected(val)}
              data={districtData}
              save="value"
            />
          </View>
        </View>
        <View style={tailwind`flex-1 items-center w-full`}>
          <CustomInput placeholder="address" label="Address" />
          <CustomInput placeholder="price" label="Price" />
          <CustomInput placeholder="size" label="Size" />
          <CustomInput placeholder="bathrooms" label="Bathrooms" />
          <CustomInput placeholder="living rooms" label="Living rooms" />
          <CustomInput placeholder="description" label="Description" />
          <CustomInput placeholder="phonenumber" label="Phonenumber" />
          <View style={tailwind`flex flex-row items-center w-10/12`}>
            <CustomToggle
              title="Garage:"
              optionOne="Yes"
              optionTwo="No"
              currentValue={hasGarage}
              setValue={sethasGarage}
            />
          </View>
          <View style={tailwind`flex flex-row items-center w-10/12`}>
            <CustomToggle
              title="State:"
              optionOne="New"
              optionTwo="Used"
              currentValue={isNew}
              setValue={setisNew}
            />
          </View>

          <CustomButton
            title="Add property"
            color="#3062C8"
            onPress={() => {
              alert("test");
            }}
          />

          <View style={tailwind`h-4`}></View>
        </View>
      </View>
    </ScrollView>
  );
};

export default AddAqarScreen;
