const recipeData = {"title":"Chilli Con Carne Pie with Cornbread Topping","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chilli Con Carne Pie with Cornbread Topping`,`Main`,`These pies are filled with Chili Con Carne and topped with corn bread! The corn bread batter only takes a few minutes to make. You can make one large pie or individual pies. You can also add vegetables into the filling - corn and peas would go especially well.`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 4, 'Pies');

i = new info('Derivative','RecipeTin Eats');

{let i = new ingredient('');
	i.add(4, ' cups ' + lnk('Shredded Beef Chilli Con Carne','Chilli Con Carne'));
	i.add(1, ' tbsp fresh parsley<note-ref>, finely chopped, optional');
i = new ingredient('Cornbread Topping:');
	i.add(0.5, ' cup butter<note-ref>, melted');
	i.add(3, ' eggs');
	i.add(1, ' cup milk');
	i.add(0.5, ' cup polenta/cornmeal<note-ref>, Note 3');
	i.add(1.5, ' cups self raising flour<note-ref>, Note 4');
	i.add(0.5, ' cup sugar');
	i.add(0.25, ' tsp salt');
	i.add(1, ' cup creamed corn');

}

m = new method('');
	m.add('Preheat the oven to 180&deg;C. Place 1 cup of Chilli Con Carne into 4 individual pie dishes.');
	m.add('Combine the Cornbread Topping dry ingredients in a bowl and give them a quick stir. Add the wet ingredients and mix to combine until lump free.');
	m.add('Pour the cornbread mixture over the filling so it is about 1.5cm thick.');
	m.add('Place pie in the oven and bake for 20 to 30 minutes until golden brown on top. To test for doneness, insert a skewer in the middle of the corn bread and make sure it comes out clean. If there is batter on the skewer, return to oven.<note-ref> If making one large one, it will take closer to 35 minutes.');
	m.add('Allow to rest for 5 minutes before serving, garnished with fresh parsley.');

n = new notes();
	n.add('As tempting as it is to pour a lot of batter onto the filling, don’t make it much thicker than 1.5cm because otherwise you will need to bake it until the top is very brown before the centre of the corn bread is cooked. Because of this, it is better to make this pie in a dish so it is flatter rather than deep. The individual pie dishes I used are rectangle in shape, 15cm x 12cm and 4cm deep.');
	n.add('You will probably have some batter left over - about &frac14; to &frac13; of it. It is difficult to make the exact amount required, especially because pie dishes differ in shape and size. If you have any batter left over, spoon it into greased ramekins or muffin tin trays and bake it at the same time as the pie. A standard muffin size corn bread will take about 15-20 minutes to bake.');
	n.add('Polenta is not really an ingredient, it is a porridge type dish made from cornmeal. it’s the Italian equivalent of mashed potatoes! But in Australia, cornmeal - fine yellow grains - is sold as "polenta", which is confusing. In most of the rest of the world, it is sold as cornmeal.');
	n.add('Self raising flour may be substituted for 3 tsp baking powder + 1&frac25; cup2 plain flour.');

n = new nutrition();
	n.energy = '591cal';
	n.protein.v = '22.9g';
	n.fat.v = '21.2g';
	n.sfat.v = '11.2g';
	n.chol.v = '124mg';
	n.carbs.v = '78.5g';
	n.sugar.v = '20.2g';
	n.fibre.v = '8.3g';
	n.Fe.rdi = '24%';
	n.Na.v = '1.2g';
	n.K.v = '116mg';
	n.Ca.rdi = '11%';
	n.vitA.rdi = '21%';
	n.vitC.rdi = '5%';
n.show();
	


