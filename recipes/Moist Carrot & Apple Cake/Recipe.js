const recipeData = {"title":"Moist Carrot & Apple Cake","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





new header(`Moist Carrot & Apple Cake`,`Main`,``);

i = new info('Prep Time', '10 min');

 i = new info('Cook Time', '1, ' hr');
i = new info('Cool Time:');
i.add(10 min');

 i = new serving('Yield', 12, 'Slices');

i = new info('Derivative', 'small cookbook');

i = new ingredient('Ingredient Group:');
i.add(2, ' cups self-raising flour');
i.add(1, ' tsp bicarbonate soda');
i.add(1, ' cup caster sugar<note-ref>Superfine');
i.add(960, 'g carrot<note-ref>~5 carrots, coarsley grated');
i.add(340, 'g apple<note-ref>~2 apples, coarsley grated');
i.add(1, ' tbsp orange rind<note-ref>finely grated');
i.add(0.25, ' cup orange juice');
i.add(0.75, ' cup olive oil');
i.add(1/3, ' cup brandy');
i.add(1, ' cup pine nuts<note-ref>roasted');
i.add(2, ' tsp icing sugar');

m = new method('');
m.add('Preheat oven the 180&deg;C. Grease a 25cm springform tin, line the base and sides with baking paper.');
m.add('Sift the flour and soda into a large bowl. Stir in the caster sugar, carrot, apple and rind. Stir in orange juice, oil, brandy and pine nuts and pour the mixture into a pan.');
m.add('Bake for 1 hour. Let stand for 10 minutes before removing from the tin. Serve dusted with sifted icing sugar.');

n = new nutrition();
	n.energy.kJ = 1720;
	n.protein.g = 5;
	n.fat.g = 22.8;
	n.sfat.g = 2.8;
	n.carbs.g = 44.5;
	n.fibre.g = 5.3;
	n.show();


