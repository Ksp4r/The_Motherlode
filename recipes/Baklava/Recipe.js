const recipeData = {
	"title":"Baklava",
	"version":"3.0.0",
	"type":"Dessert",
	"meal":["Dessert"],
	"style":[],
	"diet":["Vegetarian","Vegan","Lactose Free"],
	"hero":["Walnut","Almond","Cinnamon","Honey","Clove","Lemon"],
	"keyword":[]
}

//Version 3.0.0
h = new header(`Baklava`,`Dessert`);
	h.add('Walking around any city in Greece, the smell of baking bread and sweet treats fills the air. Beautiful bakeries are peppered across the streets, their displays enticing with tray after tray of syrup-laden desserts. Of these, the most popular and revered is the quintessential Greek dessert: baklava. A delicious concoction of flaky phyllo dough, rich nutty filling, and a generous drizzle of sweet syrup, baklava is famous for its unique combination of taste and texture.');
	
i = new info('Prep Time','30 min');

i = new info('Cook Time','35 min');

i = new serving('Yield',24, 'Pieces');

i = new info('Derivative','Koula Barydakis');
	
{let i = new ingredient('');
	i.add(12, ' sheets phyllo pastry');
	i.add(2, ' cups almonds','chopped');
	i.add(2, ' cups walnuts','chopped');
	i.add(1, ' cup sesame seeds');
	i.add(2, ' tsp ground cinnamon');
	i.add(1, ' tsp ground cloves');
	i.add(3, ' tbsp honey');
	i.add(1, ' cup extra virgin olive oil');
	i.add(24, ' Whole cloves');
i = new ingredient('For the Syrup:');
	i.add(2, ' cups water');
	i.add(1, ' cup honey');
	i.add(2, ' cups sugar');
	i.add(1, ' stick cinnamon');
	i.add(1, ' lemon','zest & juice');

}

m = new method('');
	m.add('Preheat oven to 175&deg;C. Mix almonds, walnuts, sesame seeds, cinnamon, ground cloves, and honey in a bowl.');
	m.add('Brush 4 sheets of phyllo <note-ref>(both sides)</note-ref> with olive oil and place in a 22.5 x 32.5cm baking pan. Spread half of the nut mixture evenly on top. Repeat with an additional 4 sheets of brushed phyllo and the rest of the nut mixture, then brush the remaining 4 sheets and lay them on top.');
	m.add('Cut the baklava into square pieces. Place one whole clove on each piece. Bake for 35 minutes or until top is golden brown.');
	
m = new method('Make the Syrup: ','(While the Baklava is baking)');
	m.add('Add water, honey, sugar, cinnamon stick, and lemon peel to a saucepan and bring to a boil.');
	m.add('Lower to a simmer and cook for 15 minutes, then let the syrup cool down until it�s warm. <note-ref>Not hot.</note-ref> Mix in the lemon juice.');
	m.add('Remove the baklava from the oven and pour the warm syrup over the baklava. Let cool before serving and enjoy!');
	
n = new notes();
	n.phyllo();
	
n = new nutrition();
	n.serve = '1 piece';
	n.energy.cals = 393;
	n.carbs.g = 41;
	n.protein.g = 6;
	n.fat.g = 25;
	n.sfat.g = 3;
	n.Na.mg = 49;
	n.K.mg = 180;
	n.fibre.g = 3;
	n.sugar.g = 31;
	n.vitA.IU = 4;
	n.vitC.mg = 1;
	n.Ca.mg = 110;
	n.Fe.mg = 2;
n.show();
	


