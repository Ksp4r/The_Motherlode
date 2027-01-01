const recipeData = {"title":"Royal Icing","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





new header(`Royal Icing`,`Dessert`,`This is an icing that’s made for decorating any biscuits and cookies, like the Christmas Cookies shown in the photos. It sets hard, has a lovely glossy sheen that’s like the cookies you get from gourmet stores and the best patisseries about town. <br/><br/>RAW EGG?? don’t worry! The egg is not raw. It is "cooked" by the sugar. Essentially cured actually, in the same way that salt + sugar is used to cure things like salmon. <br/><br/>Bonus: I’m also sharing my cheeky shortcut method to ice the entire surface of a cookie without using a piping bag!`);

i = new info('Prep Time', '15 min');
  
i = new serving('Yield', 60, 'Serves');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
i.add(500, 'g icing sugar<note-ref>, sifted, extra for adjusting, note 1</note-ref>');
i.add(60, 'ml egg white<note-ref>, 2 small eggs or 1&frac12; large eggs, note 2</note-ref>');
i.add(2, ' tbsp corn syrup<note-ref>, or 1&frac12; tbsp glucose syrup, note 3</note-ref>');
i.add(1.5, ' tbsp water<note-ref>, extra as needed</note-ref>');
i.add('Food dye<note-ref>, liquid or gel, by eye, note 4</note-ref>');

m = new method('');
m.add('Place Icing ingredients in a large bowl and beat for 1 minute on speed 5 until smooth and glossy. <note-ref>Start on low then speed up.</note-ref>');
m.add('Divide icing into different bowls for colouring. Add food dye and mix - keep adding colouring until you achieve the colour you are after. If icing gets too thin, add more icing sugar.');

m = new method('Consistency Test:');
m.add('Should be able to draw a figure 8 on the surface and you can see if for 2 seconds before sinking in and disappearing. Should be thick enough to pipe details but thin enough to spread smoothly on surface of cookie. Adjust as needed, &frac12; tsp at a time. <note-ref>Thin with water, thicken with icing sugar.</note-ref>');

m = new method('Piping:');
m.add('Transfer icing into disposable piping bags or ziplock bags. Snip the TINIEST bit off the corner. <note-ref>Smaller hole = better detail in icing. Remember: You can cut hole bigger, but not smaller!</note-ref> OR using very thin piping nozzle.');
m.add('Pipe decorations on cookies as desired.');
m.add('To fill a large surface, use toothpick to spread.');

m = new method('Icing Shortcut:');
m.add('Place skewer on edge of frosting bowl.');
m.add('Hold edge of cookie with two fingers, then carefully dip face of cookie into frosting. Pull out of frosting then lightly scrape surface across skewer to remove excess.');
m.add('Decorate with sprinkles etc while wet <note-ref>(so they stick)</note-ref>. Or dry completely before piping on details.');

n = new notes();
n.add('If you’re in Australia, use SOFT icing sugar not PURE icing sugar. Soft icing sugar is the everyday icing sugar used in frostings. Pure icing sugar is used for specific types of icing like royal icing which is not we are making here. You may need extra icing sugar to adjust the thickness. If you only have exactly 500g, then reduce water to 1 tbsp.');
n.add('it’s important to measure rather than use â€œ2 egg whitesâ€ because even a small difference in liquid in this icing can drastically affect the thickness. The icing needs to be perfect thickness - pipable but holds it shape but spreadable (to easily and smoothly cover cookie surface).');
n.add('Corn syrup is a sweet, clear, thick syrup that is a staple in US and Canadian recipes. It’s used in candy making and pies. For this icing, it gives the frosting a lovely sheen, rather than being matte. Substitute with glucose syrup for a very similar end result (sold in baking aisle in Australian’s grocery stores).');
n.add('Food colouring comes in 2 forms - liquid and gels. Gels are stronger so you need less. Red icing requires a LOT of colouring, about &frac34; tsp (for &frac13; of the icing mixture).');

n = new nutrition();
n.energy = '35cal';
n.protein.v = '1g';
n.fat.v = '1g';
n.carbs.v = '9g';
n.sugar.v = '9g';
n.Fe.v = '1mg';
n.Na.v = '2mg';
n.K.v = '2mg';
n.show();
>



