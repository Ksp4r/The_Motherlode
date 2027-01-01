const recipeData = {"title":"Melt-In-Your-Mouth Pecan Cookies","version":"2.3.1","type":"Dessert","meal":["Dessert","Cookies"],"style":[],"diet":["Vegetarian"],"hero":["Pecans","Vanilla"],"keyword":["Christmas"]}

//Version 2.3.1






h = new header(`Melt-In-Your-Mouth Pecan Cookies`,`Dessert`);
	h.add('My dear friend Anna D. usually hands me a tin of these melt-in-your-mouth pecan cookies at some point over the holidays. They have long been a favourite, and with the tiniest bit of coaxing, she agreed to share the recipe with me. Let’s hear it for Anna!');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 60, 'Cookies');

i = new info('Derivative','Weekend at the Cottage');

i = new ingredient();
	i.add(227, 'g butter','room temperature');
	i.add(3, ' tbsp sugar');
	i.add(1, ' tsp vanilla extract');
	i.add(2, ' cups pecans','ground');
	i.add(2, ' cups plain flour','unbleached, sifted');
	i.add('Icing sugar','for dusting');

m = new method();
	m.add('Preheat oven to 150&deg;C. Line a baking tray with baking paper.');
	m.add('Beat the butter until soft using a hand mixer. Gradually add sugar and beat until light and fluffy. Add vanilla extract and cream until smooth.');
	m.add('Use a fork to gently stir the flour and ground pecans together until evenly combined. Mix the dry ingredients into the butter mixture, then pull the dough together using hands. Roll dough into small balls. <note-ref>About 2.5cm.</note-ref>');
	m.add('Place the balls onto the prepared tray, transfer to the oven and bake for 30 minutes.');
	m.add('Let the cookies cool for a few minutes before rolling in, or dusting with, icing sugar.');

n = new notes();
	n.add('To grind the pecans, a handheld grater works well. Using a food processor or chopping by hand never achieves the required lightness of ground nuts. Remember to measure the pecans after they have been ground.');
	n.add('The direction to stir the flour and ground pecans together is a simple step, but it’s important to do it lightly and gingerly. The goal is to create an even mix of flour and ground nuts that’s airy and blends perfectly with the sugar and vanilla-whipped butter. This will ensure your finished cookies stay together and don’t crumble away.');
	n.add('Rolling the finished dough into ball shapes is an easy step, and if you have wee ones in your midst, corral them in to help. When rolling, stick with the idea of “less is more”. The quantity for each cookie is somewhere between a teaspoon and tablespoon, remembering that the cookies will swell a bit as they bake. Little cookie balls about 2.5cm raw are the suggested size.');
	n.add('The traditional big finish for these cookies is to roll them in icing sugar while they’re still warm. This completes the sweet component of the recipe and gives the cookies that characteristic snowball look.');
	n.add('Don’t be worried about the yield on this recipe. Although you’ll end up with over six dozen cookies, trust me, you’ll have tons of takers. Better still, why not package them up in attractive boxes and give them to friends as gifts. I know they’ll love you and the cookies!');

n = new nutrition();


