import React from "react";

import { useRouter } from "expo-router";

import { Image } from "react-native";
import { ScrollView } from "react-native";
import { StyleSheet } from "react-native";
import { Text } from "react-native";
import { TextInput } from "react-native";
import { TouchableOpacity } from "react-native";
import { View } from "react-native";

import { colors } from "./Colors";
import useOrderStore from "../store/index";

type HeaderProps =
{
	onSearch: (text: string) => void;
}

const categories = ["Pizza", "Sushi", "Burgers", "Lunch", "Sets", "combo"];

function Header({ onSearch }: HeaderProps)
{
	const [searchText, setSearchText] = React.useState("");
	const [isSearchVisible, setIsSearchVisible] = React.useState(false);
	const [activeTab, setActiveTab] = React.useState("Pizza");
	const inputRef = React.useRef<TextInput>(null);
	const cartCount = useOrderStore((state) => state.orders.reduce((sum: number, it: any) => sum + (it.quantity || 0), 0));

	const router = useRouter();

	function handleSearch(text: string)
	{
		setSearchText(text);
		onSearch(text);
	}

	function toggleSearch()
	{
		const next = !isSearchVisible;
		setIsSearchVisible(next);
		if (next)
		{
			setTimeout(() => { inputRef.current?.focus(); }, 50);
		}
		else
		{
			setSearchText("");
			onSearch("");
		}
	}

	return (
		<View style={styles.container}>
			<View style={styles.inner}>
				<View style={styles.topBar}>
					<View style={styles.logoRow}>
						<Text style={styles.logo}>PRONTO</Text>
						<Text style={styles.logoSub}>Pizza & Sushi</Text>
					</View>
					<View style={styles.actions}>
						<TouchableOpacity onPress={toggleSearch}>
							<Image source={require("../../assets/images/header/icon-search.png")} style={styles.smallIcon} />
						</TouchableOpacity>
						<TouchableOpacity onPress={() => router.push("/wishlist")}>
							<Image source={require("../../assets/images/header/icon-like.png")} style={styles.smallIcon} />
						</TouchableOpacity>
						<TouchableOpacity onPress={toggleSearch} style={styles.basketWrap}>
							<Image source={require("../../assets/images/homeScreen/icon-basket.png")} style={styles.smallIcon} />
							{
								cartCount > 0 &&
								(
									<View style={styles.badge}>
										<Text style={styles.badgeText}>{cartCount}</Text>
									</View>
								)
							}
						</TouchableOpacity>
					</View>
				</View>
				{
					isSearchVisible &&
					(
						<View style={styles.searchRow}>
							<Image style={styles.searchIcon} source={require("../../assets/images/header/icon-search.png")} />
							<TextInput
								ref={inputRef}
								placeholder="Search pizza, drinks, toppings..."
								placeholderTextColor={colors.grey}
								onChangeText={handleSearch}
								value={searchText}
								style={styles.input}
							/>
						</View>
					)
				}
				<View style={styles.tabWrapper}>
					<ScrollView
						horizontal
						showsHorizontalScrollIndicator={false}
						contentContainerStyle={styles.tabRow}
					>
						{
							categories.map
							(
								(tab) =>
								(
									<TouchableOpacity
										key={tab}
										onPress={() => setActiveTab(tab)}
									>
										<View style={[styles.tab, activeTab === tab && styles.activeTab]}>
											<Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
										</View>
									</TouchableOpacity>
								)
							)
						}
					</ScrollView>
				</View>
			</View>
		</View>
	);
}

const styles = StyleSheet.create
(
	{
		container:
		{
			marginHorizontal: -16,
			paddingHorizontal: 16,
		},
		inner:
		{
			paddingVertical: 12,
			gap: 12,
		},
		topBar:
		{
			flexDirection: "row",
			justifyContent: "space-between",
			alignItems: "center",
		},
		logoRow:
		{
			gap: 2,
		},
		logo:
		{
			color: colors.title,
			fontWeight: "900",
			fontSize: 18,
			letterSpacing: 0.5,
		},
		logoSub:
		{
			color: colors.grey,
			fontSize: 12,
		},
		actions:
		{
			flexDirection: "row",
			gap: 12,
		},
		basketWrap:
		{
			position: "relative",
		},
		smallIcon:
		{
			width: 22,
			height: 22,
			tintColor: colors.title,
		},
		badge:
		{
			position: "absolute",
			top: -6,
			right: -8,
			backgroundColor: colors.red,
			borderRadius: 10,
			minWidth: 18,
			height: 18,
			paddingHorizontal: 4,
			alignItems: "center",
			justifyContent: "center",
			borderWidth: 1,
			borderColor: colors.borderMuted,
		},
		badgeText:
		{
			color: colors.white,
			fontSize: 11,
			fontWeight: "700",
			lineHeight: 12,
			textAlign: "center",
		},
		searchRow:
		{
			flexDirection: "row",
			alignItems: "center",
			backgroundColor: colors.itemBackground,
			borderRadius: 12,
			borderWidth: 1,
			borderColor: colors.borderMuted,
			paddingHorizontal: 12,
			paddingVertical: 10,
			gap: 10,
		},
		searchIcon:
		{
			width: 18,
			height: 18,
			tintColor: colors.grey,
		},
		input:
		{
			flex: 1,
			color: colors.title,
			fontSize: 15,
		},
		tabWrapper:
		{
			marginHorizontal: 0,
			marginVertical: 0,
		},
		tabRow:
		{
			gap: 10,
			marginTop: 6,
			paddingRight: 24
		},
		tab:
		{
			backgroundColor: colors.chip,
			paddingVertical: 8,
			paddingHorizontal: 14,
			borderRadius: 12,
			borderWidth: 1,
			borderColor: colors.borderMuted,
		},
		activeTab:
		{
			backgroundColor: colors.white,
			borderColor: colors.white,
		},
		tabText:
		{
			color: colors.textColor,
			fontWeight: "700",
		},
		activeTabText:
		{
			color: colors.black,
		}
	}
);

export default Header;