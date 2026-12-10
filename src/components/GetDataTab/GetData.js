import React from "react";
import {connect} from "react-redux";
import {createStructuredSelector} from "reselect";
import {makeSelectUser} from "../../containers/App/selectors";
import config from "../../config";
import {
    Select,
    InputLabel,
    FormControl,
    Button,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Typography,
    Tooltip
} from "@material-ui/core";
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import FileCopy from '@material-ui/icons/FileCopy';


class GetData extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            theme: null,
            format: 'excel'
        }
    }

    handleThemeChange = (event) => {
        this.setState({theme: event.target.value})
    }

    handleFormatChange = (event) => {
        this.setState({format: event.target.value})
    }

    getUrl = () => {
        return `${config.apiUrl}api/v2/sql/${this.props.user.screenName}@fkg?srs=25832&format=${this.state.format}&q=select * from
            fkg.${this.state.theme} where
        cvr_kode=${this.props.user.properties?.cvr_kode}`
    }

    render() {
        return (<div style={{position: `relative`}}>
            <FormControl required variant="filled">
                <InputLabel htmlFor="filled-age-native-simple">Tema</InputLabel>
                <Select
                    native
                    value={this.state.theme}
                    onChange={this.handleThemeChange}
                    inputProps={{
                        name: 'Tema',
                        id: 'theme',
                    }}
                >
                    <option aria-label="None" value=""/>
                    <option value={'t_5012_afloebsledning'}>t_5012_afloebsledning</option>
                    <option value={'t_5013_afvandingskanal'}>t_5013_afvandingskanal</option>
                    <option value={'t_5014_bassin'}>t_5014_bassin</option>
                    <option value={'t_5015_begraenser'}>t_5015_begraenser</option>
                    <option value={'t_5016_broend'}>t_5016_broend</option>
                    <option value={'t_5017_broendbygvaerk'}>t_5017_broendbygvaerk</option>
                    <option value={'t_5018_fordelerbygvaerk'}>t_5018_fordelerbygvaerk</option>
                    <option value={'t_5019_etagebroend'}>t_5019_etagebroend</option>
                    <option value={'t_5020_groent_tag'}>t_5020_groent_tag</option>
                    <option value={'t_5021_byrum_og_landskabselementer_l'}>t_5021_byrum_og_landskabselementer_l</option>
                    <option value={'t_5022_byrum_og_landskabselementer_f'}>t_5022_byrum_og_landskabselementer_f</option>
                    <option value={'t_5023_nedsivningsanlaeg'}>t_5023_nedsivningsanlaeg</option>
                    <option value={'t_5024_permeabel_belaegning'}>t_5024_permeabel_belaegning</option>
                    <option value={'t_5025_pumpestation'}>t_5025_pumpestation</option>
                    <option value={'t_5026_regnbed'}>t_5026_regnbed</option>
                    <option value={'t_5027_reguleringsbygvaerk'}>t_5027_reguleringsbygvaerk</option>
                    <option value={'t_5028_rist'}>t_5028_rist</option>
                    <option value={'t_5029_samlekonstruktion'}>t_5029_samlekonstruktion</option>
                    <option value={'t_5030_sandfang'}>t_5030_sandfang</option>
                    <option value={'t_5031_spunsvaeg'}>t_5031_spunsvaeg</option>
                    <option value={'t_5032_tank'}>t_5032_tank</option>
                    <option value={'t_5033_udskiller'}>t_5033_udskiller</option>
                    <option value={'t_5034_udskillerbygvaerk'}>t_5034_udskillerbygvaerk</option>
                    <option value={'t_5035_projekt'}>t_5035_projekt</option>
                    <option value={'t_5036_vandopland'}>t_5036_vandopland</option>

                    <option value={'t_5003_draenledn'}>t_5003_draenledn</option>
                    <option value={'t_5004_draenomr'}>t_5004_draenomr</option>
                    <option value={'t_5011_draenbroend'}>t_5011_draenbroend</option>
                    <option value={'t_5104_art_invas'}>t_5104_art_invas</option>
                    <option value={'t_5106_nat_pl'}>t_5106_nat_pl</option>
                    <option value={'t_5107_art_invas_p'}>t_5107_art_invas_p</option>
                    <option value={'t_5200_aff_prod_udbr'}>t_5200_aff_prod_udbr</option>
                    <option value={'t_5300_genopd_ret'}>t_5300_genopd_ret</option>
                    <option value={'t_5400_affalds_dis'}>t_5400_affalds_dis</option>
                    <option value={'t_5401_genbr_st'}>t_5401_genbr_st</option>
                    <option value={'t_5402_genbr_con'}>t_5402_genbr_con</option>
                    <option value={'t_5506_spildev_pl_pkt'}>t_5506_spildev_pl_pkt</option>
                    <option value={'t_5600_vintervedl'}>t_5600_vintervedl</option>
                    <option value={'t_5601_hasti_daemp'}>t_5601_hasti_daemp</option>
                    <option value={'t_5602_p_zoner'}>t_5602_p_zoner</option>
                    <option value={'t_5603_hasti_omraade'}>t_5603_hasti_omraade</option>
                    <option value={'t_5604_koer_begr'}>t_5604_koer_begr</option>
                    <option value={'t_5605_vejbyggel'}>t_5605_vejbyggel</option>
                    <option value={'t_5606_vejinv'}>t_5606_vejinv</option>
                    <option value={'t_5607_ladefacilitet'}>t_5607_ladefacilitet</option>
                    <option value={'t_5608_cykelkrydspunkter'}>t_5608_cykelkrydspunkter</option>
                    <option value={'t_5609_cykelkrydspunktsstraekninger'}>t_5609_cykelkrydspunktsstraekninger</option>
                    <option value={'t_5610_cykelplanlaegning'}>t_5610_cykelplanlaegning</option>
                    <option value={'t_5611_vinterute'}>t_5611_vinterute</option>
                    <option value={'t_5612_vinterserviceomraade'}>t_5612_vinterserviceomraade</option>
                    <option value={'t_5613_p_plads'}>t_5613_p_plads</option>
                    <option value={'t_5614_stationering_cykelplanlaegning'}>t_5614_stationering_cykelplanlaegning</option>
                    <option value={'t_5700_grundej'}>t_5700_grundej</option>
                    <option value={'t_5701_lok_omr'}>t_5701_lok_omr</option>
                    <option value={'t_5702_skorst_fej'}>t_5702_skorst_fej</option>
                    <option value={'t_5705_forp_are'}>t_5705_forp_are</option>
                    <option value={'t_5706_havn_are'}>t_5706_havn_are</option>
                    <option value={'t_5707_grunds'}>t_5707_grunds</option>
                    <option value={'t_5710_born_skole_dis'}>t_5710_born_skole_dis</option>
                    <option value={'t_5711_and_dis'}>t_5711_and_dis</option>
                    <option value={'t_5712_plej_aeldr_dis'}>t_5712_plej_aeldr_dis</option>
                    <option value={'t_5713_prog_stat_dis'}>t_5713_prog_stat_dis</option>
                    <option value={'t_5715_botilbud'}>t_5715_botilbud</option>
                    <option value={'t_5716_servicetilbud'}>t_5716_servicetilbud</option>
                    <option value={'t_5717_hoeringspart'}>t_5717_hoeringspart</option>
                    <option value={'t_5800_fac_pkt'}>t_5800_fac_pkt</option>
                    <option value={'t_5801_fac_fl'}>t_5801_fac_fl</option>
                    <option value={'t_5802_fac_li'}>t_5802_fac_li</option>
                    <option value={'t_5902_jordv_anl'}>t_5902_jordv_anl</option>
                    <option value={'t_6100_vandforsyning_brandhane'}>t_6100_vandforsyning_brandhane</option>
                    <option value={'t_6122_beskyt_rum_eftersyn'}>t_6122_beskyt_rum_eftersyn</option>
                    <option value={'t_6123_event_arealanvendelse'}>t_6123_event_arealanvendelse</option>
                    <option value={'t_6124_event_veje'}>t_6124_event_veje</option>
                    <option value={'t_6125_event_bebyggelse'}>t_6125_event_bebyggelse</option>
                    <option value={'t_6126_event_forsyningsinfrastruktur_pkt'}>t_6126_event_forsyningsinfrastruktur_pkt</option>
                    <option value={'t_6127_event_forsyningsinfrastruktur_li'}>t_6127_event_forsyningsinfrastruktur_li</option>
                    <option value={'t_6128_event_forsyningsinfrastruktur_fl'}>t_6128_event_forsyningsinfrastruktur_fl</option>
                    <option value={'t_6129_event_afspaerring_barriere_li'}>t_6129_event_afspaerring_barriere_li</option>
                    <option value={'t_6130_event_afspaerring_barriere_fl'}>t_6130_event_afspaerring_barriere_fl</option>
                    <option value={'t_6131_event_beredskab_sikkerhed_pkt'}>t_6131_event_beredskab_sikkerhed_pkt</option>
                    <option value={'t_6132_event_beredskab_sikkerhed_li'}>t_6132_event_beredskab_sikkerhed_li</option>
                    <option value={'t_6133_event_beredskab_sikkerhed_fl'}>t_6133_event_beredskab_sikkerhed_fl</option>
                    <option value={'t_6134_grid'}>t_6134_grid</option>
                    <option value={'t_6135_kontaktpunkter'}>t_6135_kontaktpunkter</option>
                    <option value={'t_6200_nat_geo'}>t_6200_nat_geo</option>
                    <option value={'t_6201_kult_geo'}>t_6201_kult_geo</option>
                    <option value={'t_6202_landk_omr'}>t_6202_landk_omr</option>
                    <option value={'t_6203_landk_vur'}>t_6203_landk_vur</option>
                    <option value={'t_6204_bygningsvurderingsgruppe'}>t_6204_bygningsvurderingsgruppe</option>
                    <option value={'t_6205_bygningsvurdering'}>t_6205_bygningsvurdering</option>
                    <option value={'t_6801_parl_li'}>t_6801_parl_li</option>
                    <option value={'t_6802_parl_pkt'}>t_6802_parl_pkt</option>
                    <option value={'t_6803_parl_omr'}>t_6803_parl_omr</option>
                </Select>
            </FormControl>
            <FormControl required variant="filled" style={{marginLeft: '10px'}}>
                <InputLabel htmlFor="filled-age-native-simple">Format</InputLabel>
                <Select
                    native
                    value={this.state.format}
                    onChange={this.handleFormatChange}
                    inputProps={{
                        name: 'Format',
                        id: 'format',
                    }}
                >
                    <option value={'excel'}>Excel</option>
                    <option value={'csv'}>Csv</option>
                    <option value={'geojson'}>GeoJSON</option>
                    <option value={'ogr/ESRI Shapefile'}>ESRI Shapefile</option>
                    <option value={'ogr/GPKG'}>GeoPackage</option>
                    <option value={'ogr/GML'}>GML</option>
                </Select>
            </FormControl>

            <div style={{visibility: this.state.theme ? "visible" : "hidden", marginTop: "15px"}}>
                <Button variant="contained" color="primary" href={this.getUrl()} target={"_blank"}>
                    Hent data som {this.state.format}
                </Button>
                <div style={{marginTop: "20px"}}>
                    <Accordion square>
                        <AccordionSummary
                            expandIcon={<ExpandMoreIcon/>}
                            aria-controls="panel1a-content"
                            id="panel1a-header"
                        >
                            <Typography>Url til data</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <Tooltip title="Kopier til udklipsholderen" placement="left">
                                <Button onClick={() => {
                                    navigator.clipboard.writeText(this.getUrl()).then()
                                }}
                                ><FileCopy/>
                                </Button>
                            </Tooltip>
                            <div>
                                {this.getUrl()}
                            </div>
                        </AccordionDetails>
                    </Accordion>
                </div>
            </div>
        </div>)
    }
}

const mapStateToProps = createStructuredSelector({
    user: makeSelectUser()
});

export default connect(mapStateToProps)(GetData);
