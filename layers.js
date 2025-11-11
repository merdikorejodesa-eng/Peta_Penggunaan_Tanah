ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([370683.454177, 9134822.816606, 373689.850312, 9136414.720142]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Batas_Adm_Ukirsari_1 = new ol.format.GeoJSON();
var features_Batas_Adm_Ukirsari_1 = format_Batas_Adm_Ukirsari_1.readFeatures(json_Batas_Adm_Ukirsari_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_Batas_Adm_Ukirsari_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Adm_Ukirsari_1.addFeatures(features_Batas_Adm_Ukirsari_1);
var lyr_Batas_Adm_Ukirsari_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Adm_Ukirsari_1, 
                style: style_Batas_Adm_Ukirsari_1,
                popuplayertitle: 'Batas_Adm_Ukirsari',
                interactive: true,
    title: 'Batas_Adm_Ukirsari<br />\
    <img src="styles/legend/Batas_Adm_Ukirsari_1_0.png" /> <br />\
    <img src="styles/legend/Batas_Adm_Ukirsari_1_1.png" /> Pemakaman<br />\
    <img src="styles/legend/Batas_Adm_Ukirsari_1_2.png" /> Permukiman<br />\
    <img src="styles/legend/Batas_Adm_Ukirsari_1_3.png" /> Sawah Tadah Hujan<br />\
    <img src="styles/legend/Batas_Adm_Ukirsari_1_4.png" /> Sawah Tadah Hujan (LSD)<br />\
    <img src="styles/legend/Batas_Adm_Ukirsari_1_5.png" /> Tambak Udang<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Batas_Adm_Ukirsari_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Batas_Adm_Ukirsari_1];
lyr_Batas_Adm_Ukirsari_1.set('fieldAliases', {'Id': 'Id', 'Penggunaan': 'Penggunaan', });
lyr_Batas_Adm_Ukirsari_1.set('fieldImages', {'Id': 'Range', 'Penggunaan': 'TextEdit', });
lyr_Batas_Adm_Ukirsari_1.set('fieldLabels', {'Id': 'no label', 'Penggunaan': 'inline label - visible with data', });
lyr_Batas_Adm_Ukirsari_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});