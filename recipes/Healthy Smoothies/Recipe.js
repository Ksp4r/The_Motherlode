let recipeData = {
	"version": "4.0.0",
	"meal": [
		"Drink"
	],
	"diet": [
		"Vegetarian"
	],
	"style": [],
	"hero": [],
	"keyword": [
		"All in One",
		"Fast",
		"Simple"
	],
	"title": "Healthy Smoothies",
	"type": "Drink"
};

{ let h = new header(`Healthy Smoothies`);
	h.add(`Relatively simple smoothies with various ingredients & flavours. <br>Just blend the selected ingredients until smooth and enjoy.`);
}

{ let i = new serving('Yield',1, `Serve`);}


{ let i = new ingredient(`Avocado Berry Protein Smoothie`);
	i.add(0.5, ' avocado','seed removed');
	i.add(0.5, ' banana');
	i.add(0.5, 'cup blueberries');
	i.add(1, 'small handfull walnuts');
	i.add(1, 'scoop whey isolate protien powder');
	i.add(0.5, 'cup light coconut milk');
}

{ let i = new ingredient(`Vanilla Spinach Protein Smoothie`);
	i.add(1, 'scoop vanilla whey protein powder');
	i.add(0.5, 'cup blueberries','frozen');
	i.add(1, 'banana','frozen');
	i.add(2, 'tbsp coconut flakes','dried, unsweetened');
	i.add(1, 'handful spinach leaves');
	i.add(1, 'cup light coconut milk');
}

{ let i = new ingredient(`Tropical Post-Run Smoothie`);
	i.add(3/4, 'cup mango','frozen');
	i.add(1/4, 'cup pineapple','frozen');
	i.add(1, 'cup spinach / kale');
	i.add(1, 'cup coconut water');
}

{ let i = new ingredient(`Kale blueberry Smoothie`);
	i.add(0.5, 'cup kale');
	i.add(0.5, 'cup blueberries','frozen');
	i.add(1, 'Scoop vanilla protein powder');
	i.add(1, 'cup almond milk','unsweetened');
	i.add(0.5, 'tbsp almond butter');
	i.add(2, 'ice cubes');
}
document.getElementById('ingredient-container').classList.add('multi-container');
