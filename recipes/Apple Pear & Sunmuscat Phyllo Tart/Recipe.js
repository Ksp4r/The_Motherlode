const recipeData = {"title":"Apple Pear & Sunmuscat Phyllo Tart","version":"2.3.1","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegan","Vegetarian","Lactose Free"],"hero":["Apple","Pear"],"keyword":[]}

//Version 2.3.1






new header(`Apple Pear & Sunmuscat Phyllo Tart`,`Dessert`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time','20 min');

i = new serving('Yield', 8, 'Serves');;

i = new info('Derivative','Sunbeam');

i = new ingredient('');
	i.add(5, ' sheets phyllo pastry');
	i.add(60, 'g vegan butter','melted');
	i.add(40, 'g pecans','toasted and chopped');
	i.add(30, 'g Walnuts','toasted and chopped');
	i.add(100, 'g Slivered Almonds','toasted');
	i.add(50, 'g Sunmuscats');
	i.add(50, 'g fresh breadcrumbs');
	i.add(0.5, ' tsp ground cinnamon');
	i.add(3, ' tbsp maple syrup');
	i.add(2, ' apples','cored & cut into thin wedges');
	i.add(2, ' pears','cored & cut into thin wedges');
	i.add(1, ' tbsp coconut sugar');

m = new method('');
	m.add('Preheat oven to 200&deg;C. Line a baking tray with baking paper.');
	m.add('Combine all nuts, sunmuscats, breadcrumbs and cinnamon, toss to combine then drizzle over the maple syrup and mix well. Reserve &frac13; cup of this mixture.');
	m.add('Lay 1 sheet of filo onto prepared tray. Brush evenly with melted butter, sprinkle over &frac14; of the nut mixture. ');
	m.add('Brush a second sheet with butter and arrange on top, repeat with another &frac14; of the nut mixture. ');
	m.add('Repeat twice more, so you have 4 layers of brushed filo and nut mixture, then brush remaining filo sheet with butter and place on top. ');
	m.add('Arrange apple and pear slices on top, brush with remaining butter then sprinkle over reserved nut mixture and coconut sugar.');
	m.add('Bake for 25-30 mins until pastry is golden. Cut into slices and serve with rocket.');

n = new notes();
	n.phyllo();


