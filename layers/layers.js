var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PoligonAmpekKoto_1 = new ol.format.GeoJSON();
var features_PoligonAmpekKoto_1 = format_PoligonAmpekKoto_1.readFeatures(json_PoligonAmpekKoto_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PoligonAmpekKoto_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PoligonAmpekKoto_1.addFeatures(features_PoligonAmpekKoto_1);
var lyr_PoligonAmpekKoto_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PoligonAmpekKoto_1, 
                style: style_PoligonAmpekKoto_1,
                popuplayertitle: 'Poligon Ampek Koto',
                interactive: true,
    title: 'Poligon Ampek Koto<br />\
    <img src="styles/legend/PoligonAmpekKoto_1_0.png" /> Empang<br />\
    <img src="styles/legend/PoligonAmpekKoto_1_1.png" /> Hutan<br />\
    <img src="styles/legend/PoligonAmpekKoto_1_2.png" /> Kebun<br />\
    <img src="styles/legend/PoligonAmpekKoto_1_3.png" /> Ladang<br />\
    <img src="styles/legend/PoligonAmpekKoto_1_4.png" /> Padang Rumput<br />\
    <img src="styles/legend/PoligonAmpekKoto_1_5.png" /> Pasir<br />\
    <img src="styles/legend/PoligonAmpekKoto_1_6.png" /> Permukiman<br />\
    <img src="styles/legend/PoligonAmpekKoto_1_7.png" /> Sawah<br />\
    <img src="styles/legend/PoligonAmpekKoto_1_8.png" /> Sungai<br />\
    <img src="styles/legend/PoligonAmpekKoto_1_9.png" /> <br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_PoligonAmpekKoto_1.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_PoligonAmpekKoto_1];
lyr_PoligonAmpekKoto_1.set('fieldAliases', {'id': 'id', 'Tutupan La': 'Tutupan La', 'Nilai CP': 'Nilai CP', });
lyr_PoligonAmpekKoto_1.set('fieldImages', {'id': 'TextEdit', 'Tutupan La': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_PoligonAmpekKoto_1.set('fieldLabels', {'id': 'no label', 'Tutupan La': 'inline label - always visible', 'Nilai CP': 'no label', });
lyr_PoligonAmpekKoto_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});