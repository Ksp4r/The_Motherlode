const recipeData = {"title":"Blueberry Cheesecake","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Blueberry Cheesecake`,`Dessert`,`To say this Blueberry Cheesecake is bursting with blueberries is an understatement! Baked to achieve that elusive light-yet-rich creamy cheesecake filling, studded with blueberries inside and smothered in an incredible glossy blueberry sauce topping. it’s magnificent! don’t be daunted by the number of steps - they are straightforward, I’ve just broken it down into managable steps. Cheesecakes are actually less "risky" than cakes because - no worries about not rising, sinking in middle etc. If blueberries are expensive right now but you’re absolutely busting to make this, skip the topping and serve with cream instead.`);

i = new info('Prep Time', '30 min');

i = new info('Cook Time', '1 hr 10 min');

i = new serving('Yield', 12, 'serves');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('Biscuit Base:');
	i.add(200, 'g Arnott’s Marie crackers<note-ref>, or other plain biscuit, note 1</note-ref>');
	i.add(120, 'g unsalted butter<note-ref>, melted</note-ref>');
i = new ingredient('Blueberry Topping:');
	i.add(375, 'g blueberries<note-ref>, Note 3</note-ref>');
	i.add(2, ' tbsp lemon juice');
	i.add(0.5, ' cup sugar');
	i.add(0.5, ' tsp vanilla extract');
	i.add(1.5, ' tsp cornflour / cornstarch');
	i.add(2, ' tbsp water');
i = new ingredient('Cheesecake Filling:');
	i.add(500, 'g cream cheese<note-ref>, well softened</note-ref>');
	i.add(2, ' tbsp plain / all-purpose flour');
	i.add(1, ' tsp vanilla extract');
	i.add(0.5, ' cup yoghurt / sour cream');
	i.add(1.5, ' cups caster sugar');
	i.add(1, ' lemon','zested, optional');
	i.add(3, ' eggs','room temperature');
	i.add(250, 'g blueberries');


m = new method('Preparation:');
	m.add('Preheat oven to 160&deg;C. Place shelf in middle of oven.');
	m.add('Get a 20cm springform cake tin. Turn the base UPSIDE DOWN, butter lightly then press on a square piece of parchment/baking paper. Then clip into the springform pan - excess paper will stick out. Butter and line the side of the pan. <note-ref>Note 4</note-ref>');

m = new method('Biscuit Base:');
	m.add('Break up biscuits roughly by hand and place in a food processor. Blitz to fine crumbs. Add butter, briefly blitz until dispersed and it resembles wet sand. Pour into the prepared cake tin. Use a spatula to roughly spread it out over the base and up the walls. <note-ref>Note 5</note-ref>');
	m.add('Use something with a flat base and vertical edges (I use a measuring cup) to press the crumbs up the wall almost to the top of the sides, and flatten the base.');

m = new method('Filling:');
	m.add('Use a stand mixer (with paddle) or handheld beater to beat the cream cheese until just smooth, no longer than 20 seconds on speed 4.<note-ref> You do not want to aerate cheesecake filling too much as it causes cracks when it bakes</note-ref>');
	m.add('Add flour, beat for 5 seconds on speed 4 until just incorporated. Add vanilla, sour cream, sugar and lemon zest. Beat until just combined (10 sec max, speed 4).');
	m.add('Add eggs one at a time - beat for 5 seconds on speed 4 in between each. After the last egg, beat as needed until batter is smooth - but stop beating immediately once smooth.');
	m.add('Stir in blueberries with a rubber spatula. Pour into prepared crust.');
	m.add('Bake for 70 minutes. The top should be a bit puffed, very light golden brown, not cracked, and near perfectly flat. It should jiggle slightly when you gently shake the pan (sets in next step).');
	m.add('Cool the cake in the oven with the door open approx. 20cm for about 2 hours, then refrigerate for 4 hours+ in the pan or overnight. Cake will sink and surface should be flat. <note-ref>Note 6</note-ref>');
	m.add('Remove sides of springform pan. Use overhang paper to slide cheesecake off the cake pan base. Then slide the cheesecake off the paper.');

m = new method('Blueberry Topping:');
	m.add('Place 1 cup of blueberries (125g), vanilla, sugar and lemon juice in a saucepan. Stir then bring to simmer over medium heat. Simmer for 7 minutes until blueberries breakdown. ');
	m.add('Mix cornflour and water, then stir in - it wil thicken quickly.');
	m.add('Stir in remainig blueberries. Sauce should be syrupy - remove from stove and cool. Will thicken as it cools.');
	m.add('Once cool, stir. Adjust thickness, &frac12; tsp of water at a time, to make it the perfect "oozing" consistency (see video, Note 7) - be careful, don’t make it runny!<note-ref>, Note 7');
	m.add('Spoon onto cheesecake so it’s completely covered - you’ll have maybe &frac12; cup sauce left, good for touch ups. Refrigerate 2 hours+. Slice and serve!');

n = new notes();
	n.add('Any plain sweet biscuits or crackers will work fine here, you need 2 cups of crumbs. Arnott’s Marie Crackers, Arrowroot and Nice are ideal.');
	n.add('The crumb should be like wet sand so when pressed, it stays packed firmly, especially up the wall. it’s delicate when uncooked but once the filling is cooked, it becomes much more stable.');
	n.add('In the UK and some parts of Europe, block cream cheese isn’t available. If you can only get spreadable cream cheese in tubs (softer than block), skip the sour cream. ');
	n.add('Make sure the cream cheese is quite soft but not melting. The softer it is = easier to beat until smooth = less beating = less aeration = no cracks. Too much beating = aerated cake = cake rises = cracks.');
	n.add('Blueberries can be fresh or frozen. If using frozen, do not thaw before adding into batter, and add 5 minutes onto the bake time. ');
	n.add('Blackberries and raspberries should work with no alteration to the recipe as they have similar cooking qualities to blueberries.');
	n.add('The base of springform pans have a slight ridge. By inverting it, there is no ridge which makes it easier to slide the cheesecake on a serving platter without ruining the crust. There is no risk of batter leakage as the crust is thick enough to hold it all in.');
	n.add('Buiscuts may also be crushed in a ziplock bag using a rolling pin or large can. After butter is added, it should just hold together when pressed between fingers.');
	n.add('<strong>Cool in Oven:</strong> This ensures creamy inside and stops surface from cracking.');
	n.add('Cracks occur due to oven temp too high or overcooking.');
	n.add('In this recipe, you stop cooking when it’s still quite jiggly, which means it’s actually still a bit undercooked in the middle.');
	n.add('By leaving it in the oven, it finishes cooking but the declining temp stops it from overcooking.');
	n.add('If you don’t do this step, you have to cook for longer in the oven to cook middle through which makes it rise too much = cracked surface and not as creamy inside.');
	n.add('But if yours does crack a touch, it Doesn’t matter - you’re smothering it in blueberry sauce!');
	n.add('Blueberry topping should be like thick syrup consistency, not a set jelly. It should ooze slightly when cut.');
	n.add('Cake is at its best consumed within 4 days, after that I feel like it starts getting denser but still really fab, most people wouldn’t notice a difference! Ideal to top the day of or day before. After 2 to 3 days, the top does start to "sweat" but it’s not very noticeable.');

n = new nutrition();
	n.energy.cals = 489;
	n.protein.g = 5;
	n.fat.g = 28;
	n.sfat.g = 15;
	n.chol.mg = 114;
	n.carbs.g = 55;
	n.sugar.g = 41;
	n.fibre.g = 1;
	n.Fe.mg = 1.4;
	n.Na.mg = 284;
	n.K.mg = 184;
	n.Ca.mg = 80;
	n.vitA.IU = 945;
	n.vitC.mg = 24.6;
n.show();
	


