import { View, Text, Image, TouchableOpacity, Switch } from "react-native";
import React, { useEffect } from "react";
import tailwind from "twrnc";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { Icon } from "@rneui/base";
import { useDispatch } from "react-redux";
import { logout } from "../context/actions/authActions";
import { useSelector } from "react-redux";

const ProfileScreen = ({navigation}:any) => {
  const [darkmode, setDarkmode] = React.useState(false);
  const dispatch = useDispatch<any>();
  const authData = useSelector((state: any) => state.auth);

  function handleLogout() {
    dispatch(logout());
  }
  useEffect(() => {
    console.log("data changed " + JSON.stringify(authData));
    if (authData.user == null) {
          navigation.navigate("Login");
    }
  }, [authData]);

  return (
    <View style={tailwind`flex-col items-center w-full h-full bg-white`}>
      <View style={tailwind`flex-row self-start items-center p-5`}>
        <Text style={tailwind`font-bold text-3xl`}>Profile</Text>
      </View>
      <View style={tailwind`flex-col items-center w-full`}>
        <TouchableOpacity activeOpacity={0.9}>
          <Image
            style={tailwind`aspect-1 w-30 rounded-full`}
            source={{
              uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
          />
          <FontAwesome
            style={tailwind`absolute top-22 left-23`}
            color={"#246BFD"}
            size={35}
            name="pencil-square"
          />
        </TouchableOpacity>

        <Text style={tailwind`my-2 font-bold text-2xl`}>Emma Mason</Text>
      </View>
      <View style={tailwind`w-11/12 h-0.5 rounded-full bg-slate-200`}></View>
      <TouchableOpacity
        //  activeOpacity={0.9}
        style={tailwind`flex-row  w-full px-8 pt-10 items-center`}
      >
        <View style={tailwind` flex items-center justify-center w-15 h-10`}>
          <FontAwesome size={35} name="history" />
        </View>
        <Text style={tailwind`ml-5 font-semibold text-lg`}>
          View post history
        </Text>
        <View style={tailwind`ml-auto`}>
          <Icon size={32} name="chevron-forward" type="ionicon" />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        //  activeOpacity={0.9}
        style={tailwind`flex-row  w-full px-8 pt-10 items-center`}
      >
        <View style={tailwind` flex items-center justify-center w-15 h-10`}>
          <Icon size={35} name="phone" type="enttypo" />
        </View>

        <Text style={tailwind`ml-5 font-semibold text-lg`}>
          Change phone number
        </Text>
        <View style={tailwind`ml-auto`}>
          <Icon size={32} name="chevron-forward" type="ionicon" />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        //  activeOpacity={0.9}
        onPress={() => setDarkmode(!darkmode)}
        style={tailwind`flex-row  w-full px-8 pt-10 items-center`}
      >
        <View style={tailwind` flex items-center justify-center w-15 h-10`}>
          <Icon size={40} name="light-down" type="entypo" />
        </View>
        <Text style={tailwind`ml-5 font-semibold text-lg`}>Dark Mode </Text>
        <View style={tailwind`ml-auto`}>
          <Switch
            style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
            trackColor={{ false: "#EEEEEE", true: "#FFFFFF" }}
            thumbColor={darkmode ? "#4882FE" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={(val) => setDarkmode(val)}
            value={darkmode}
          />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          handleLogout();
        }}
        //  activeOpacity={0.9}
        style={tailwind`flex-row  w-full px-8 pt-10 items-center`}
      >
        <View style={tailwind` flex items-center justify-center w-15 h-10`}>
          <Icon
            size={34}
            style={tailwind`pl-2`}
            name="logout"
            type="MaterialIcons"
          />
        </View>

        <Text style={tailwind`ml-5 font-semibold text-lg `}>Logout</Text>
        <View style={tailwind`ml-auto`}>
          <Icon size={32} name="chevron-forward" type="ionicon" />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        //  activeOpacity={0.9}
        style={tailwind`flex-row  w-full px-8 pt-10 items-center`}
      >
        <View style={tailwind` flex items-center justify-center w-15 h-10`}>
          <Icon
            color={"#FA706F"}
            size={34}
            style={tailwind``}
            name="delete"
            type="MaterialIcons"
          />
        </View>

        <Text style={tailwind`ml-5 font-semibold text-lg text-[#FA706F]`}>
          Delete Account
        </Text>
        <View style={tailwind`ml-auto`}>
          <Icon
            color={"#FA706F"}
            size={32}
            name="chevron-forward"
            type="ionicon"
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;
