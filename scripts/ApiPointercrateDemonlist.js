class ApiPointercrateDemonlist extends ApiPointercrateRatedPlus{
    constructor(apiEndpoint="https://pointercrate.com/api/",pageSize=75,totalSize=150,maxRankingForProgress=75){
		super(apiEndpoint);
		this.scoreCacheEndpoint="https://cf-worker.finite-weeb.xyz/rankcache/pointercrate_demonlist/leaderboard";
        this.skipUnrated=true;
        //this.lbSuffix="demonlist";
	}
}