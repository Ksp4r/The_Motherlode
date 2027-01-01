const recipeData = {"title":"Magic Crust Custard Pie","version":"2.3.1","type":"Dessert","meal":["Dessert","Pie"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Vanilla"],"keyword":[]}

//Version 2.3.1






h = new header(`Magic Crust Custard Pie`,`Dessert`);
	h.add('This custard pie is similar to chess pie, but prepared in a wonderfully unique way! It’s not a very sweet dessert. The texture reminds us of flan without the caramel. If you want something sweeter, we’d suggest swapping the milk for heavy cream and the margarine for butter. Also, cinnamon would be delicious sprinkled on top too. Super easy to make, we really liked this custard pie.');

i = new info('Prep Time', '5 min');

i = new info('Cook Time','45 min');

i = new serving('Yield', 8, 'Slices');

i = new info('Derivative','Robyn Witte');

i = new ingredient();
	i.add(0.25, ' cup margarine');
	i.add(4, ' eggs');
	i.add(0.75, ' cup sugar');
	i.add(1, ' pinch salt');
	i.add(2, ' cups milk');
	i.add(2, ' tsp vanilla extract');
	i.add(0.5, ' cup plain flour');

m = new method();
	m.add('Put all the ingredients in a blender and blend for 30 seconds.');
	m.add('Grease a 23cm pie plate.');
	m.add('Pour the batter into the pie plate and sprinkle with nutmeg.');
	m.add('Bake for 45 minutes. <note-ref>The flour will settle and form its own crust.</note-ref>');
	
n = new notes();
	n.add('User Comments:');
		n.sub('I make this with butter. Nutmeg and cinnamon on top and have tried this with brown sugar and cream also! Always worked, always delicious!');
		n.sub('This was really fast and easy. I did substitute 2 cups of whole chocolate milk for the milk and reduced the amount of sugar by half. I didn’t use a blender this time, but I will next time. It was tasty, topped with a bit of whipped cream.');
			n.sublist.setAttribute('class','quote');


