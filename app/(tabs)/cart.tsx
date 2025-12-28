import React from "react";

import { Ionicons } from "@expo/vector-icons";

import { FlatList } from "react-native";
import { Image } from "react-native";
import { StyleSheet } from "react-native";
import { Text } from "react-native";
import { TouchableOpacity } from "react-native";
import { View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "../components/Colors";
import { useOrderStore } from "../store/index";

function calculateTotalAmount
(
	orders: any[],
	getPriceForPizza: (item: any) => { pricePizza: string; price: number; volume: string }
)
{
	let totalAmount = 0;
	orders.forEach((item: any) =>
	{
		const explicitPrice = typeof item.price === "object" && item.price?.price ? item.price.price : null;
		const base = explicitPrice ?? getPriceForPizza(item).price;
		const itemTotal = base * (item.quantity || 1);
		totalAmount += itemTotal;
	});
	return { totalAmount: `$${totalAmount.toFixed(2)}` };
}

function BasketScreen()
{
	const orders = useOrderStore((state) => state.orders);
	const clearOrders = useOrderStore((state) => state.clearOrders);
	const removeOrder = useOrderStore((state) => state.removeOrder);
	const confirmOrder = useOrderStore((state) => state.confirmOrder);
	const increaseQuantity = useOrderStore((state) => state.increaseQuantity);
	const decreaseQuantity = useOrderStore((state) => state.decreaseQuantity);
	const totalItems = useOrderStore((state) => state.totalItems());
	const getPriceForPizza = useOrderStore((state) => state.getPriceForPizza);
	const [confirmationMessage, setConfirmationMessage] = React.useState("");

	const total = calculateTotalAmount(orders, getPriceForPizza);

	function handleClear()
	{
		clearOrders();
		setConfirmationMessage("Order successfully cleared!");
		setTimeout(() => { setConfirmationMessage(""); }, 2000);
	}

	function handleRemove(item: any)
	{
		removeOrder(item);
	}

	function handleConfirm()
	{
		confirmOrder();
		setConfirmationMessage("Order successfully confirmed!");
		setTimeout(() => { setConfirmationMessage(""); }, 2000);
	}

	function renderItem({ item }: { item: any })
	{
		return (
			<View style={styles.item}>
				<View style={styles.imageContainer}>
					<Image source={item.image} style={styles.image} />
				</View>
				<View style={styles.wrapRight}>
					<View style={styles.wrapTitle}>
						<TouchableOpacity onPress={() => handleRemove(item)}>
							<Ionicons name="close-circle" size={20} color={colors.title} />
						</TouchableOpacity>
					</View>
					<View style={styles.priceContainer}>
						<View style={styles.priceText}>
							<Text style={styles.titlePrice}>Price:</Text>
							<Text style={styles.price}>
								{typeof item.price === "object" && item.price?.price ? `$${item.price.price.toFixed(2)}` : getPriceForPizza(item).pricePizza}
							</Text>
						</View>
					</View>
					<View style={styles.quantityContainer}>
						<TouchableOpacity onPress={() => increaseQuantity(item)}>
							<Text style={styles.quantityButton}>+</Text>
						</TouchableOpacity>
						<Text style={styles.quantity}>{item.quantity}</Text>
						<TouchableOpacity onPress={() => decreaseQuantity(item)}>
							<Text style={styles.quantityButton}>-</Text>
						</TouchableOpacity>
					</View>
				</View>
			</View>
		);
	}

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.titleContainer}>
				<Text style={styles.titleClear} onPress={handleClear}>Clear</Text>
				<Text style={styles.titleOrder}>{`In your basket ${totalItems} items`}</Text>
			</View>
			<FlatList
				data={orders}
				renderItem={renderItem}
				keyExtractor={(item) => `${item.id} - ${item.selectedSize}`}
			/>
			<View style={styles.cartItemContainer}>
				{
					orders.length === 0 &&
					(
						<Image source={require("../../assets/images/homeScreen/icon-basket.png")} style={styles.iconCart} />
					)
				}
			</View>
			{
				orders.length > 0 &&
				(
					<View style={styles.totalContainer}>
						<View style={styles.wrapTotal}>
							<View style={styles.wrapTotalTitle}>
								<Text style={styles.totalTitle}>Total:</Text>
								<Text style={styles.totalPrice}>{total.totalAmount}</Text>
							</View>
						</View>
						<TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
							<Text style={styles.wrapTotal}>Confirm Order</Text>
						</TouchableOpacity>
					</View>
				)
			}
			{
				confirmationMessage &&
				(
					<View style={styles.confirmationMessageContainer}>
						<Text style={styles.confirmationMessageText}>{confirmationMessage}</Text>
					</View>
				)
			}
		</SafeAreaView>
	);
}

const styles = StyleSheet.create
(
	{
		container:
		{
			flex: 1,
			backgroundColor: colors.mainBackground,
		},
		titleContainer:
		{
			marginHorizontal: 30,
			marginTop: 10,
		},
		titleClear:
		{
			fontSize: 18,
			marginLeft: "auto",
			color: colors.green,
		},
		titleOrder:
		{
			fontSize: 18,
			fontWeight: "bold",
			color: colors.textColor,
		},
		item:
		{
			backgroundColor: colors.itemBackground,
			margin: 10,
			padding: 5,
			gap: 20,
			minHeight: 100,
			flexDirection: "row",
			justifyContent: "space-between",
			borderRadius: 10,
			borderWidth: 2,
			borderColor: colors.shadowColor,
		},
		imageContainer:
		{
			justifyContent: "center",
			alignItems: "center",
			padding: 8,
		},
		image:
		{
			width: 120,
			height: 120,
			resizeMode: "stretch"
		},
		wrapRight:
		{
			gap: 10,
			flex: 1,
		},
		wrapTitle:
		{
			flexDirection: "row",
			alignItems: "flex-end",
		},
		priceContainer:
		{
			flexDirection: "row",
			justifyContent: "space-between",
		},
		priceText:
		{
			flexDirection: "column",
		},
		titlePrice:
		{
			fontSize: 14,
			fontWeight: "bold",
			textDecorationLine: "underline",
			color: colors.textColor,
		},
		price:
		{
			fontSize: 20,
			color: colors.green,
		},
		totalPrice:
		{
			fontSize: 20,
			fontWeight: "bold",
			color: colors.green,
		},
		quantityContainer:
		{
			flexDirection: "row",
			marginTop: 20,
			borderWidth: 1,
			borderColor: colors.green,
			borderRadius: 10,
		},
		quantityButton:
		{
			marginHorizontal: 20,
			fontSize: 16,
			fontWeight: "bold",
			color: colors.green,
		},
		quantity:
		{
			fontSize: 18,
			color: colors.white,
		},
		cartItemContainer:
		{
			flex: 70,
			justifyContent: "center",
			alignItems: "center",
		},
		iconCart:
		{
			width: 91,
			height: 91,
		},
		totalContainer:
		{
			margin: 10,
		},
		wrapTotal:
		{
			flexDirection: "row",
			justifyContent: "space-between"
		},
		wrapTotalTitle:
		{
			flexDirection: "row",
			alignItems: "center",
		},
		totalTitle:
		{
			color: colors.title,
			fontSize: 18,
		},
		confirmButton:
		{
			backgroundColor: colors.green,
			padding: 14,
			borderRadius: 8,
			marginTop: 10,
			alignItems: "center",
		},
		confirmationMessageContainer:
		{
			backgroundColor: "lightgreen",
			padding: 10,
			borderRadius: 8,
			marginBottom: 40,
			alignItems: "center",
		},
		confirmationMessageText:
		{
			color: "darkgreen",
			fontSize: 16,
		}
	}
);

export default BasketScreen;