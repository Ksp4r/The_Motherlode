const recipeData = {"title":"Cheesecake Brownies","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Cheesecake Brownies`,`Dessert`,`Traditional cheesecake brownies use a lot more butter, sugar and full-fat cream cheese, but this version gets a healthy makeover with white whole-wheat flour and reduced-fat cream cheese. don’t worry, the extra eggs still keep this fudgy brownie rich and decadent.`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '1 hr');

i = new serving('Yield', 16, 'Brownies');

i = new info('Derivative','Breana Lai Killeen');

{let i = new ingredient('');
	i.add(1/3, ' cup sugar');
	i.add(1, ' tsp vanilla extract');
	i.add(1, ' pinch salt');
	i.add(1, ' large egg<note-ref>, room temperature</note-ref>');
	i.add(0.25, ' cup whole-wheat flour');
	i.add(225, 'g reduced-fat cream cheese<note-ref>, room temperature</note-ref>');
i = new ingredient('Chocolate Batter:');
	i.add(0.5, ' cup unsalted butter');
	i.add(1, ' cup sugar');
	i.add(1, ' cup bittersweet chocolate chips');
	i.add(0.75, ' cup cocoa powder');
	i.add(1, ' tsp vanilla extract');
	i.add(0.5, ' tsp salt');
	i.add(3, ' eggs<note-ref>, room temperature</note-ref>');
	i.add(0.75, ' cup whole-wheat flour');
}


m = new method('');
	m.add('Preheat oven to 180&deg;C. Line an 20cm square baking pan with baking paper, leaving a 2.5cm overhang on 2 sides. Lightly coat with cooking spray.');
	m.add('Melt butter in a large saucepan over medium-low heat. Add sugar and chocolate chips; whisk constantly just until the chocolate has melted and the mixture is mostly smooth, about 30 seconds. Remove from heat and stir in cocoa, vanilla and salt. Let cool, stirring occasionally, for 10 minutes. Whisk in 3 eggs, 1 at a time; stir until the batter is glossy and smooth. Transfer &frac13; cup of the batter to a small bowl and set aside. Gently fold the flour into the batter in the pot.');
	m.add('Beat cream cheese with an electric mixer in a large bowl until smooth. Add the remaining sugar, flour, vanilla and pinch of salt. Beat until smooth, scraping down the sides of the bowl as necessary. Add the remaining egg and beat again until smooth.');
	m.add('Spread the brownie batter evenly in the prepared baking pan, then top with the cream cheese batter, spreading evenly. Dollop the reserved brownie batter onto the cream cheese layer. Using a toothpick or sharp knife, swirl the dolloped brownie batter into the cheesecake layer.');
	m.add('Bake for 30 to 35 minutes, until a toothpick inserted in the center comes out clean. Let cool completely before cutting and serving.');
	


