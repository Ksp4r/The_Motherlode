const recipeData = {"title":"Rick Stein's Custard Tart","version":"2.4.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Vanilla"],"keyword":[]}

//Version 2.4.0






h = new header("Rick Stein`s Custard Tart");
	h.add("You simply cannot beat a custard tart – especially with its hypnotic wobble! Rick Stein’s custard tart recipe does contain a dozen egg yolks (bear with us here) and yes, it’s indulgent but it’s definitely worth it for a special occasion like Christmas.");
	h.add("Or, if you don’t have that many eggs at home, try Lisa Faulkner’s filo pastry custard tart.");
	
i = new info('Prep Time','40 min');

i = new info('Cook Time', '1 hr 5 min');

i = new info('Chill Time', '5 hrs');

i = new serving('Yield', 12, 'Slices');

i = new info('Derivative','deliciousmagazene.co.uk');


i = new ingredient('For the Pastry');
	i.add(225, 'g plain flour','extra for dusting');
	i.add(75, 'g caster sugar');
	i.add(110, 'g butter','cubed and chilled');
	i.add(1, ' medium egg','beaten');
	i.add(3, ' tsp whole milk');

i = new ingredient('For the Filling');
	i.add(500, 'ml double cream');
	i.add(1, ' tsp vanilla bean paste');
	i.add(75, 'g caster sugar');
	i.add(12, ' large egg yolks','note 1');
	i.add('Nutmeg','To top');

m = new method();
	m.add('Put the flour, sugar and a pinch of fine salt in a food processor, then pulse to combine. Add the butter and pulse again until the mixture resembles breadcrumbs. Pulse in the beaten egg and 2 tsp milk until the dough starts to come together, adding a little more milk if needed. (Or, rub the flour, sugar, salt and butter together with your fingertips in a mixing bowl until it resembles breadcrumbs. With a dinner knife, mix in the egg and enough milk to form a dough.) Shape the dough into a disc, wrap and chill for 1 hour. <note-ref>See note 2.</note-ref>');
	m.add('Heat the oven to 200°C. Roll out the pastry on a floured surface to a 30cm circle. Use to line the tin, leaving a little overhang. Chill again for 20 minutes. <note-ref>Make the filling in the meantime.</note-ref>');
	
	m = new method('Make the Filling:');
	m.add('Heat the cream and vanilla paste in a pan until just steaming, but don’t let it boil. In a bowl, whisk the sugar and yolks until pale and frothy (see tip). Carefully pour the hot cream over the yolks, whisking all the time to prevent them from scrambling. Set aside.');
	m.add('Line the tart case with baking paper, fill with baking beans/raw rice and bake for 15 minutes. Remove the paper and beans/rice, trim any excess pastry and bake for 5-6 minutes more until the edges are biscuit coloured. Leave to cool.');
	m.add('Turn down the oven to 150°C. Pour the cooled custard into the cooled tart case and bake for 40-45 minutes until just set at the edges with a nice wobble in the centre. It will firm up as it cools. While the custard is still hot, grate over plenty of fresh nutmeg to cover the top, then leave to cool for 1 hour. Remove from the tin and either serve immediately with crème fraîche and seasonal fruits or chill for at least 4 hours.');

n = new notes();
	n.add('Make the leftover egg whites into a meringue by beating with a pinch of sugar and freeze for up to 3 months');
	n.add('Make the pastry, to the end of step 1, up to 2 days ahead. The cooked and cooled pastry case will keep in an airtight container for up to 2 days. Wrap any leftover tart and chill for up to 2 days.');

n = new nutrition();
	n.energy.cals = 464;
	n.fat.g = 36.3;
	n.sfat.g = 20.5;
	n.protein.g = 6.2;
	n.carbs.g = 27.7;
	n.sugar.g = 13.4;
	n.fibre.g = 0.8;
	n.Na.mg = 800;
n.show();


