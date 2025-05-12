import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Animated,
  TextInput,
  Keyboard,
} from "react-native";
import i18n from "../../../i18n/I18n";
import { useTheme } from "../../../context/themeContext";

import { SelectListProps } from "..";

interface ExtendedSelectListProps extends SelectListProps {
  translateValues?: boolean; // New prop to control translation of values
}

type L1Keys = { key?: any; value?: any; disabled?: boolean | undefined };

const SelectList: React.FC<ExtendedSelectListProps> = ({
  disabled,
  setSelected,
  placeholder,
  boxStyles,
  inputStyles,
  dropdownStyles,
  dropdownItemStyles,
  dropdownTextStyles,
  maxHeight,
  data,
  defaultOption,
  searchicon = false,
  arrowicon = false,
  closeicon = false,
  search = false,
  searchPlaceholder = i18n.t("search"),
  notFoundText = "No data found",
  disabledItemStyles,
  disabledTextStyles,
  onSelect = () => {},
  save = "key",
  dropdownShown = false,
  fontFamily,
  translateValues = true,
}) => {
  const { theme } = useTheme();

  const oldOption = React.useRef(null);
  const [_firstRender, _setFirstRender] = React.useState<boolean>(true);
  const [dropdown, setDropdown] = React.useState<boolean>(dropdownShown);
  const [selectedval, setSelectedVal] = React.useState<any>("");
  const [height, setHeight] = React.useState<number>(200);
  const animatedvalue = React.useRef(new Animated.Value(0)).current;
  const [filtereddata, setFilteredData] = React.useState(data);

  const slidedown = () => {
    setDropdown(true);
    Animated.timing(animatedvalue, {
      toValue: height,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };
  const slideup = () => {
    Animated.timing(animatedvalue, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false,
    }).start(() => setDropdown(false));
  };

  // Helper function to determine display value
  const getDisplayValue = (value: any) => {
    if (translateValues && value) {
      const translated = i18n.t(value);
      // If the translation returns the key itself, assume it doesn't exist
      if (
        translated !== value &&
        translated !== `[missing "${i18n.locale}.${value}" translation]`
      ) {
        return translated;
      }
    }
    return value;
  };

  React.useEffect(() => {
    if (maxHeight) setHeight(maxHeight);
  }, [maxHeight]);

  React.useEffect(() => {
    setFilteredData(data);
  }, [data]);

  React.useEffect(() => {
    if (_firstRender) {
      _setFirstRender(false);
      return;
    }
    onSelect();
  }, [selectedval]);

  React.useEffect(() => {
    if (
      !_firstRender &&
      defaultOption &&
      oldOption.current != defaultOption.key
    ) {
      oldOption.current = defaultOption.key;
      setSelected(defaultOption.key);
      setSelectedVal(defaultOption.value);
    }
    if (defaultOption && _firstRender && defaultOption.key != undefined) {
      oldOption.current = defaultOption.key;
      setSelected(defaultOption.key);
      setSelectedVal(defaultOption.value);
    }
  }, [defaultOption]);

  React.useEffect(() => {
    if (!_firstRender) {
      if (dropdownShown) slidedown();
      else slideup();
    }
  }, [dropdownShown]);

  return (
    <View>
      {dropdown && search ? (
        <View style={[styles.wrapper, boxStyles]}>
          <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
            {!searchicon ? (
              <Image
                tintColor={theme.text}
                source={require("../../../../assets/search.png")}
                resizeMode="contain"
                style={{ width: 20, height: 20, marginRight: 7 }}
              />
            ) : (
              searchicon
            )}

            <TextInput
              placeholder={searchPlaceholder}
              onChangeText={(val) => {
                let result = data.filter((item: L1Keys) => {
                  val.toLowerCase();
                  let row = String(item.value).toLowerCase();
                  return row.search(val.toLowerCase()) > -1;
                });
                setFilteredData(result);
              }}
              style={[
                { padding: 0, height: 20, flex: 1, fontFamily },
                inputStyles,
              ]}
            />
            <TouchableOpacity disabled={disabled} onPress={() => slideup()}>
              {!closeicon ? (
                <Image
                  tintColor={theme.text}
                  source={require("../../../../assets/close.png")}
                  resizeMode="contain"
                  style={{ width: 17, height: 17 }}
                />
              ) : (
                closeicon
              )}
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <TouchableOpacity
          disabled={disabled}
          style={[styles.wrapper, boxStyles]}
          onPress={() => {
            if (!dropdown) {
              Keyboard.dismiss();
              slidedown();
            } else {
              slideup();
            }
          }}
        >
          <Text style={[{ fontFamily }, inputStyles]}>
            {selectedval == ""
              ? i18n.t(placeholder!) || i18n.t("select option")
              : getDisplayValue(selectedval)}
          </Text>
          {!arrowicon ? (
            <Image
              tintColor={disabled ? theme.background : theme.text}
              source={require("../../../../assets/chevron.png")}
              resizeMode="contain"
              style={{ width: 20, height: 20 }}
            />
          ) : (
            arrowicon
          )}
        </TouchableOpacity>
      )}

      {dropdown ? (
        <Animated.View
          style={[
            { maxHeight: animatedvalue },
            styles.dropdown,
            dropdownStyles,
          ]}
        >
          <ScrollView
            contentContainerStyle={{
              paddingVertical: 10,
              overflow: "hidden",
            }}
            nestedScrollEnabled={true}
          >
            {filtereddata.length >= 1 ? (
              filtereddata.map((item: L1Keys, index: number) => {
                let key = item.key ?? item.value ?? item;
                let value = item.value ?? item;
                let disabled = item.disabled ?? false;
                if (disabled) {
                  return (
                    <TouchableOpacity
                      disabled={disabled}
                      style={[styles.disabledoption, disabledItemStyles]}
                      key={index}
                      onPress={() => {}}
                    >
                      <Text
                        style={[
                          { color: "#c4c5c6", fontFamily },
                          disabledTextStyles,
                        ]}
                      >
                        {getDisplayValue(value)}
                      </Text>
                    </TouchableOpacity>
                  );
                } else {
                  return (
                    <TouchableOpacity
                      disabled={disabled}
                      style={[styles.option, dropdownItemStyles]}
                      key={index}
                      onPress={() => {
                        if (save === "value") {
                          setSelected(value);
                        } else {
                          setSelected(key);
                        }

                        setSelectedVal(value);
                        slideup();
                        setTimeout(() => {
                          setFilteredData(data);
                        }, 800);
                      }}
                    >
                      <Text style={[{ fontFamily }, dropdownTextStyles]}>
                        {getDisplayValue(value)}
                      </Text>
                    </TouchableOpacity>
                  );
                }
              })
            ) : (
              <TouchableOpacity
                disabled={disabled}
                style={[styles.option, dropdownItemStyles]}
                onPress={() => {
                  setSelected(undefined);
                  setSelectedVal("");
                  slideup();
                  setTimeout(() => setFilteredData(data), 800);
                }}
              >
                <Text style={[{ fontFamily }, dropdownTextStyles]}>
                  {i18n.t(notFoundText)}
                </Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </Animated.View>
      ) : null}
    </View>
  );
};

export default SelectList;

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "gray",
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dropdown: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "gray",
    marginTop: 10,
    overflow: "hidden",
  },
  option: { paddingHorizontal: 20, paddingVertical: 8, overflow: "hidden" },
  disabledoption: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "whitesmoke",
    opacity: 0.9,
  },
});
