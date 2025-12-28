import React from "react";

import { Dimensions } from "react-native";
import { FlatList } from "react-native";
import { Image } from "react-native";
import { NativeScrollEvent } from "react-native";
import { NativeSyntheticEvent } from "react-native";
import { Share } from "react-native";
import { StyleSheet } from "react-native";
import { Text } from "react-native";
import { TouchableWithoutFeedback } from "react-native";
import { View } from "react-native";

import { colors } from "../components/Colors";

interface PromotionItem
{
	id: string;
	image: any;
	sharedLink: string;
}

const DATA: PromotionItem[] =
[
	{ id: "1", image: require("../../assets/images/header/food-story-1.jpg"), sharedLink: "https://foodstory.com/promotion1" },
	{ id: "2", image: require("../../assets/images/header/food-story-2.jpg"), sharedLink: "https://foodstory.com/promotion2" },
	{ id: "3", image: require("../../assets/images/header/food-story-3.jpg"), sharedLink: "https://foodstory.com/promotion3" },
];

const { width } = Dimensions.get("screen");

function PromotionScreen()
{
	const [selectedId, setSelectedId] = React.useState(0);
	const [circleColor, setCircleColor] = React.useState(["black", "black", "black"]);

	function handleShare(sharedLink: string)
	{
		Share.share({ message: `Check out this image: ${sharedLink}` })
			.then((result) =>
			{
				if (result.action === Share.dismissedAction) return;
			})
			.catch((error) => console.error("Error sharing promotion:", error));
	}

	function handleItemSelect(id: number, sharedLink: string)
	{
		setSelectedId(id);
		handleShare(sharedLink);
	}

	function onFlatListScroll(event: NativeSyntheticEvent<NativeScrollEvent>)
	{
		const { contentOffset } = event.nativeEvent;
		const currentIndex = Math.round(contentOffset.x / width);
		setSelectedId(currentIndex);
		updateCircleColors(currentIndex);
	}

	function updateCircleColors(currentIndex: number)
	{
		const newColors = circleColor.map((color, index) => index === currentIndex ? "grey" : "red");
		setCircleColor(newColors);
	}

	function renderItem({ item, index }: { item: PromotionItem; index: number })
	{
		return (
			<View style={{ width }}>
				<TouchableWithoutFeedback onPress={() => handleItemSelect(index, item.sharedLink)}>
					<View>
						<Image source={item.image} style={styles.itemImage} />
					</View>
				</TouchableWithoutFeedback>
			</View>
		);
	}

	return (
		<View style={styles.container}>
			<TouchableWithoutFeedback>
				<View style={styles.wrapBackground}>
					<Text style={styles.title}>Sale</Text>
					<View style={styles.wrapContent}>
						<FlatList
							data={DATA}
							horizontal
							pagingEnabled
							showsHorizontalScrollIndicator={false}
							keyExtractor={(item) => item.id}
							renderItem={renderItem}
							extraData={selectedId}
							onScroll={onFlatListScroll}
						/>
						<View style={styles.circleContainer}>
							{circleColor.map((color, index) => (
								<View key={index} style={[styles.circle, { backgroundColor: color }]} />
							))}
						</View>
					</View>
				</View>
			</TouchableWithoutFeedback>
		</View>
	);
}

const styles = StyleSheet.create
(
	{
		headerImage:
		{
			color: "#808080",
			bottom: -90,
			left: -35,
			position: "absolute",
		},
		titleContainer:
		{
			flexDirection: "row",
			gap: 8,
		},
		container:
		{
			flex: 1
		},
		wrapBackground:
		{
			flex: 1,
			backgroundColor: colors.itemBackground,
			justifyContent: "center",
			alignItems: "center",
		},
		title:
		{
			fontSize: 28,
			fontWeight: "bold",
			textAlign: "center",
			color: colors.green,
			marginBottom: 20,
			textDecorationLine: "underline",
		},
		wrapContent:
		{
			height: "75%",
			overflow: "scroll",
		},
		itemImage:
		{
			width: 300,
			height: 500,
			alignSelf: "center",
		},
		circleContainer:
		{
			flexDirection: "row",
			justifyContent: "center",
			alignItems: "center",
			marginTop: 10,
		},
		circle:
		{
			width: 10,
			height: 10,
			borderRadius: 5,
			marginHorizontal: 5,
		}
	}
);

export default PromotionScreen;