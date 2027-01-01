const recipeData = {"title":"Kale Chips","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":["Keto"],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Kale Chips`,`Side`,`These are the rave in the raw food world! You can change the flavours up and put your own slant on them. I love lime and chilli, but garlic is delicious too`);
	h.add('Having a good dehydrator makes these a breeze to make. If you don’t own a dehydrator use your oven if it goes as low as 40-50 but not any higher. Put your oven onto fanbake and use a wire rack to place your chips on so the air can circulate around them.');

i = new info('Derivative','Deborah Murtagh');

i = new ingredient('Dressing:');
	i.add(0.5, ' cup tahini paste');
	i.add(1, ' lemon','juiced');
	i.add(2, ' cloves garlic');
	i.add(0.25, ' cup water');
	i.add(1, ' pinch of salt');
	
i = new ingredient('Topping: ','(optional)')
	i.add(1, ' tbsp nutritional yeast');
	i.add(1, ' tsp Dulse flakes');

m = new method('');
	m.add('Blend all the dressing ingredients together.');
	m.add('Massage dressing into each piece of kale.');
	m.add('Place on the tray in a single layer and sprinkle with Dulse Flakes and Nutrition Yeast. Dehydrate for 4 hours, then turn and continue to dehydrate until they’re crispy!');
	m.add('If you own an Excalibur, place onto the teflex sheets until they are practically dry. Then remove the teflex sheet and turn chips over onto the mesh mat and finish drying until they are crisp.');
	m.add('If you don’t own an dehydrator; place onto an oven rack in the oven on the lowest heat setting and fanbake slowly over several hours until crisp.');



