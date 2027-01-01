const recipeData = {"title":"Croissant Custard Slice","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Croissant Custard Slice`,`Dessert`,`Can you believe this vanilla slice only takes 15 minutes to prep and 10 minutes to cook? it’s filled with custard, topped with croissants and perfect for afternoon tea.`);

i = new info('Prep Time', '2 hrs 15 min');

 i = new info('Cook Time', '10 min');

 i = new info('Derivative', 'Tracy Rutherford');

i = new ingredient('');
	i.add(40, 'g Butter<Note-Ref>, Chopped');
	i.add(1.5, ' Cups Milk');
	i.add(300, 'ml Thickened Cream');
	i.add(0.5, ' Cup Custard Powder');
	i.add(16, ' Mini Croissants');
	i.add(1/3, ' Cup Caster Sugar');
	i.add(1, ' Tsp Vanilla Bean Paste');
	i.add('Icing Sugar<Note-Ref>, To Dust');


m = new method('');
	m.add('Preheat oven to 180&deg;C. Place croissants on a large baking tray. Bake for 5 minutes then transfer to a wire rack to cool.<note-ref> They will become crisp on cooling.');
	m.add('Use a balloon whisk to whisk the custard powder, caster sugar and &frac14; cup of milk in a saucepan until smooth. Stir in the cream and remaining milk. Place over medium low heat and cook for 10 minutes, whisking slowly then more vigorously as the mixture thickens and comes to a simmer. Continue to cook, stirring constantly, for 1 minute. Whisk in the butter and vanilla until combined.');
	m.add('Pour the custard mixture into a heatproof bowl. Set aside to cool until just warm, stirring often with a spatula to release heat and to prevent a skin forming. Meanwhile, grease a 16 x 26cm slice pan and line with baking paper, allowing the paper to overhang above the long sides. Use a small serrated knife to carefully cut the croissants in half horizontally. Arrange enough croissant bottom halves, cut-side up, over base of prepared pan to cover neatly, cutting small pieces from leftover croissant to fill gaps.');
	m.add('Drop large spoonfuls of the custard over croissant base and gently spread to make an even layer. Arrange croissant tops, cut-side down, over the custard. <note-ref> You probably won’t use them all, don’t worry if there are some gaps.');
	m.add(' ');
	m.add('Place in the fridge for 2 hours to set. Dust with icing sugar and use a small serrated knife to cut into slices to serve.');


