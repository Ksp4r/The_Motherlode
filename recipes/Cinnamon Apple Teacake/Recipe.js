const recipeData = {"title":"Cinnamon Apple Teacake","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Cinnamon Apple Teacake`,`Dessert`);
	h.add('Apples take centre stage in this lovely teacake! The crumb is soft and beautifully moist, there’s apple inside and on top. It takes time to chop the apple, but the cake part is dead easy - just a bowl and a wooden spoon! (Plus a whisk and rubber spatula. But NO electric mixer required!)');
	
i = new info('Prep Time', '15 min');
	
i = new info('Cook Time', '50 min');
	
i = new serving('Yield', 12, 'Slices');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('Cinnamon Apples:');
	i.add(600, 'g granny smith apples','or any other type, ~4 large, peeled and cored, note 1');
	i.add(2.5, ' tsp ground cinnamon');
	i.add(50, 'g unsalted butter','melted');
	i.add(2, ' tbsp sugar');
	
i = new ingredient('Dry:');
	i.add(255, 'g plain flour');
	i.add(2, ' tsp baking powder');
	i.add(0.5, ' tsp salt');
	
i = new ingredient('Wet:');
	i.add(60, 'g unsalted butter','melted');
	i.add(125, 'ml canola / vegetable oil');
	i.add(2, ' large eggs','room temperature, ~55g each, note 2');
	i.add(150, 'g sugar','caster preferred but not essential');
	i.add(2, ' tsp vanilla extract');
	
i = new ingredient('Glaze: ','(optional)');
	i.add(1.5, ' tbsp apricot jam','or other flavour');
	i.add(1, ' tbsp water');
	
	
m = new method('');
	m.add('Preheat oven to 180&deg;C. <note-ref>All oven Types.</note-ref> Grease a 20cm springform pan with butter, then line with baking paper');
	
m = new method('Apples:');
	m.add('Chop half the apples into 1.25cm pieces, and the other half into 3mm slices. Place into seperate bowls.');
	m.add('Drizzle each bowl with half the butter, sugar and cinnamon. Toss to coat and set aside.');
	
m = new method('Batter:');
	m.add('Whisk Dry ingredients in a large bowl.');
	m.add('Pour Wet ingredients in a separate bowl in the order listed. Whisk well to combine.');
	m.add('Pour Wet mixture into the Dry ingredients bowl. Mix with a wooden spoon or rubber spatula until flour is incorporated.');
	m.add('Add chopped apple. Gently mix through until JUST dispersed. <note-ref>To keep the cinnamon on the apple, not dispersed through batter.</note-ref> Scrape into cake pan and smooth the surface.');
	m.add('Top with sliced apples - fan them out in a circle, overlapping each other by &frac14;. <note-ref>Fiddle away to use up all the apple & make it even!</note-ref>');
	m.add('Bake 50 minutes, or until skewer inserted into the centre comes out clean. <note-ref>See note 3. Cover loosely with foil if you have to bake beyond 50 min to stop apples burning.<note-ref>');
	m.add('Place on cooling rack, release sides of springform pan.');
	
m = new method('Glaze and Serve:');
	m.add('Place jam and water in a small bowl, microwave 20 seconds to warm, then mix.');
	m.add('Brush apples on surface with glaze.');
	m.add('Allow to cool at least 30 minutes before cutting with sharp knife. <note-ref>It is perfect when it’s still slightly warm in the middle.</note-ref>');
	
n = new notes();
	n.add(' I like making this with tart apples like Granny Smith, Gala, Honey Crisp, for both the flavour the slight tartness adds (rather than just being completely sweet) and that they tend to hold up slightly better for baking. But this recipe will work beautifully with any apples - I’ve made it with all sorts over the years (Delicious, Fuji, even Golden Delicious).');
	n.add('Make sure the eggs are not fridge cold as they will partially solidify the butter and you’ll end up with a thicker than ideal batter (cake will still work, but will take longer to bake).'); 
	n.sub('Submerge the eggs in a bowl of warm tap water for 10 minutes - this will be enough to take the chill out.');
	n.add('It’s important to use the skewer test to check for doneness because apples differ in juiciness. Really juicy apples leech more liquid into batter during bake, adding 5 - 10 minutes extra bake time.');
	n.add('This is not one of those plain cakes that need cream or ice cream to serve. It’s ultra moist and loaded with flavour. But if you really wanted to, my first pick would be vanilla ice cream.');
	n.add('This is one of the rare cakes in the world that truly holds up well and is just as good 4 days later as it was on the day. Still perfectly moist, gets slightly "pudding like" around the apples (which only makes it better). Store in the fridge if it’s hot where you are, but it must be served at room temp (cold is just not the same!)');
	n.add('Ordinarily for cakes, I’d reduce the temperature for fan forced ovens but because this batter is quite thick and it’s topped with apples which weighs the cake down. It takes longer for heat to get through to the middleand doesn’t cook through in the same time. So for this cake, use the same temperature whether standard or fan forced.');
	
n = new nutrition();
	n.serve = '1 slice';
	n.energy = '299cal';
	n.carbs.v = '35g';
	n.protein.v = '3g';
	n.fat.v = '17g';
	n.sfat.v = '5g';
	n.chol.v = '46mg';
	n.Na.v = '111mg';
	n.K.v = '160mg';
	n.fibre.v = '2g';
	n.sugar.v = '20g';
	n.vitA.v = '278IU';
	n.vitC.v = '2mg';
	n.Fe.v = '1mg';
n.show();
	


