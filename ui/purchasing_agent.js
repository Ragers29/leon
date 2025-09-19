// 二级分类数据
const subCategories = [
    ["连衣裙", "T恤", "衬衫", "半身裙", "牛仔裤", "外套", "针织衫", "羽绒服", "休闲裤", "西装"],
    ["T恤", "衬衫", "牛仔裤", "休闲裤", "西服", "夹克", "羽绒服", "运动裤", "毛衣", "短裤"],
    ["运动鞋", "休闲鞋", "皮鞋", "高跟鞋", "帆布鞋", "靴子", "凉鞋", "拖鞋", "板鞋", "单鞋"],
    ["双肩包", "手提包", "钱包", "斜挎包", "旅行箱", "拉杆箱", "手拿包", "腰包", "电脑包", "卡包"],
    ["口红", "粉底", "眼影", "睫毛膏", "腮红", "香水", "护肤套装", "面膜", "防晒", "卸妆"],
    ["奶粉", "纸尿裤", "婴儿车", "婴儿床", "宝宝洗护", "儿童玩具", "辅食", "孕妇装", "学步车", "安全座椅"],
    ["手机", "平板", "笔记本", "台式机", "耳机", "智能手表", "相机", "音响", "U盘", "硬盘"],
    ["冰箱", "洗衣机", "空调", "电视", "热水器", "微波炉", "吸尘器", "电饭煲", "电磁炉", "饮水机"],
    ["零食", "坚果", "饼干", "糖果", "巧克力", "牛奶", "饮料", "方便面", "罐头", "调味品"],
    ["床品", "沙发", "餐桌", "椅子", "衣柜", "书柜", "茶几", "地毯", "窗帘", "灯具"]
];
const detailBox = document.getElementById('agent-category-detail');
function renderDetail(idx) {
    const arr = subCategories[idx] || [];
    detailBox.innerHTML = arr.map(item => `<span class='agent-category-subitem'>${item}</span>`).join(' ');
}
// 初始显示第一个分类
renderDetail(0);
document.querySelectorAll('.agent-category-item').forEach((el, idx) => {
    el.addEventListener('mouseenter', function () {
        document.querySelectorAll('.agent-category-item').forEach(e => e.classList.remove('active'));
        el.classList.add('active');
        renderDetail(idx);
    });
});