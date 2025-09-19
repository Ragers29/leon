let walletBalance = 12888.50;
// 卡包数据
let cardPack = [
    { type: 'bank', name: '招商银行', no: '6225881234567890' }
];
let payBind = {
    alipay: { bind: true, account: 'alipay@demo.com', phone: '13800000000' },
    wechat: { bind: true, account: 'wxid_123456', phone: '13900000000' }
};
// 修改模拟数据，增加更多流水记录，状态包含审核中、失败
const walletRecords = [
    { date: '2025-09-01', amount: '+500.00', type: '充值', method: '支付宝', balance: '12888.50', remain: '12888.50', status: '成功' },
    { date: '2025-09-02', amount: '-200.00', type: '提现', method: '银行卡', balance: '12688.50', remain: '12688.50', status: '成功' },
    { date: '2025-09-03', amount: '+100.00', type: '充值', method: '微信', balance: '12788.50', remain: '12788.50', status: '成功' },
    { date: '2025-09-04', amount: '-300.00', type: '提现', method: '银行卡', balance: '12488.50', remain: '12488.50', status: '审核中' },
    { date: '2025-09-05', amount: '+800.00', type: '充值', method: '支付宝', balance: '13288.50', remain: '13288.50', status: '成功' },
    { date: '2025-09-06', amount: '-100.00', type: '提现', method: '微信', balance: '13188.50', remain: '13188.50', status: '失败' },
    { date: '2025-09-07', amount: '+1200.00', type: '充值', method: '银行卡', balance: '14388.50', remain: '14388.50', status: '成功' },
    { date: '2025-09-08', amount: '-50.00', type: '提现', method: '支付宝', balance: '14338.50', remain: '14338.50', status: '审核中' }
];
// 在 payBind 之外新增支付密码变量
let payPassword = '123456'; // 示例初始密码
let payPwdVisible = false;

// 钱包主菜单点击（只展开/收起分支，不高亮、不渲染内容）
document.getElementById('walletMenuBtn').onclick = function (e) {
    e.stopPropagation();
    let subMenu = document.getElementById('walletSubMenu');
    subMenu.style.display = (subMenu.style.display === 'block') ? 'none' : 'block';
    // 取消所有主菜单和钱包分支高亮
    document.querySelectorAll('.personal-nav-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll('.wallet-sub-link').forEach(l => l.classList.remove('active'));
    // 隐藏所有内容区
    document.querySelectorAll('.personal-tab').forEach(tab => tab.style.display = 'none');
};

// 其他主菜单点击（只保留这一段，包含地址管理渲染）
document.querySelectorAll('.personal-nav-link').forEach(function (link) {
    if (link.id === 'walletMenuBtn') return; // 跳过钱包主菜单
    link.onclick = function () {
        // 取消所有主菜单和钱包分支高亮
        document.querySelectorAll('.personal-nav-link').forEach(function (l) { l.classList.remove('active') });
        document.querySelectorAll('.wallet-sub-link').forEach(function (l) { l.classList.remove('active') });
        // 高亮当前
        this.classList.add('active');
        // 隐藏所有tab
        document.querySelectorAll('.personal-tab').forEach(function (tabDiv) {
            tabDiv.style.display = 'none';
        });
        // 钱包分支菜单收起
        document.getElementById('walletSubMenu').style.display = 'none';
        // 清空钱包内容区，防止内容残留
        var walletContent = document.getElementById('walletContentArea');
        if (walletContent) walletContent.innerHTML = '';
        // 显示对应内容
        var tab = this.getAttribute('data-tab');
        if (tab) {
            var showDiv = document.getElementById('tab-' + tab);
            if (showDiv) {
                showDiv.style.display = '';
                // 地址管理时渲染地址
                if (tab === 'address') renderAddressList();
            }
        }
    };
});

// 钱包分支点击
document.querySelectorAll('.wallet-sub-link').forEach(function (el) {
    el.onclick = function () {
        // 取消所有主菜单和钱包分支高亮
        document.querySelectorAll('.personal-nav-link').forEach(e => e.classList.remove('active'));
        document.querySelectorAll('.wallet-sub-link').forEach(e => e.classList.remove('active'));
        el.classList.add('active');
        // 隐藏所有tab
        document.querySelectorAll('.personal-tab').forEach(tab => tab.style.display = 'none');
        // 钱包分支菜单展开
        document.getElementById('walletSubMenu').style.display = 'block';
        // 渲染钱包内容
        let type = el.getAttribute('data-wallet');
        if (type === 'balance') renderWalletBalance();
        if (type === 'card') renderWalletCard();
        if (type === 'record') renderWalletRecord();
    };
});


// 余额页面
function renderWalletBalance() {
    document.getElementById('walletContentArea').innerHTML = `
        <div class="wallet-balance-box">
            <div class="wallet-balance-title">当前余额</div>
            <div class="wallet-balance-amount">¥${walletBalance.toFixed(2)}</div>
            <div class="wallet-balance-btns">
                <button class="edit-btn" onclick="openWithdrawModal()">提现</button>
                <button class="edit-btn" onclick="openRechargeModal()">充值</button>
            </div>
        </div>
    `;
}

// 提现弹窗
function openWithdrawModal() {
    document.getElementById('withdrawModal').style.display = 'flex';
    renderWithdrawType();
}
function closeWithdrawModal() {
    document.getElementById('withdrawModal').style.display = 'none';
}
function renderWithdrawType() {
    let type = document.getElementById('withdrawType').value;
    let bankRow = document.getElementById('bankSelectRow');
    if (type === 'bank') {
        bankRow.style.display = 'flex';
        let select = document.getElementById('bankCardSelect');
        select.innerHTML = '';
        cardPack.forEach(card => {
            select.innerHTML += `<option value="${card.no}">${card.name}（尾号${card.no.slice(-4)}）</option>`;
        });
    } else {
        bankRow.style.display = 'none';
    }
}
function getWithdrawCode() { alert('验证码已发送'); }
function confirmWithdraw() {
    alert('提现成功');
    closeWithdrawModal();
}

// 卡包管理页面
function renderWalletCard() {
    let html = `<div class="wallet-card-box">
        <div class="wallet-card-title">线上支付管理</div>
        <div class="wallet-card-pay">
            <div>
                支付宝：${payBind.alipay.bind
                    ? `<span style="color:#1890ff;">已绑定</span> <span style="color:#888;">${payBind.alipay.account}</span>
                       <button class="edit-btn" onclick="showPayDetail('alipay')">查看</button>
                       <button class="edit-btn" style="background:#ff4d4f;margin-left:8px;" onclick="unbindPay('alipay')">解绑</button>`
                    : '<button class="edit-btn" onclick="openBindPayModal(\'alipay\')">去绑定</button>'}
            </div>
            <div>
                微信支付：${payBind.wechat.bind
                    ? `<span style="color:#1890ff;">已绑定</span> <span style="color:#888;">${payBind.wechat.account}</span>
                       <button class="edit-btn" onclick="showPayDetail('wechat')">查看</button>
                       <button class="edit-btn" style="background:#ff4d4f;margin-left:8px;" onclick="unbindPay('wechat')">解绑</button>`
                    : '<button class="edit-btn" onclick="openBindPayModal(\'wechat\')">去绑定</button>'}
            </div>
        </div>
        <div class="wallet-card-title" style="margin-top:24px;">支付密码</div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;">
            <input id="payPwdInput" type="${payPwdVisible ? 'text' : 'password'}" value="${payPassword}" readonly style="width:120px;letter-spacing:4px;font-size:18px;">
            <span style="cursor:pointer;font-size:18px;" onclick="togglePayPwdVisible()">
                <svg width="22" height="22" style="vertical-align:middle;">
                    <use xlink:href="#${payPwdVisible ? 'icon-eye-open' : 'icon-eye-close'}"></use>
                </svg>
            </span>
            <button class="edit-btn" style="margin-left:8px;" onclick="openEditPayPwdModal()">修改支付密码</button>
            <button class="edit-btn" style="margin-left:8px;background:#faad14;" onclick="openForgetPayPwdModal()">忘记密码？</button>
        </div>
        <div class="wallet-card-title" style="margin-top:24px;">银行卡管理</div>
        <div class="wallet-card-bank">
            ${
                cardPack.length
                ? cardPack.map((card, idx) => `<div>${card.name}（尾号${card.no.slice(-4)}）
                    <button class="edit-btn" onclick="showBankDetail(${idx})">查看</button>
                    <button class="edit-btn" style="background:#ff4d4f;margin-left:8px;" onclick="unbindBankCard(${idx})">解绑</button>
                </div>`).join('')
                : '<div style="color:#888;">无</div>'
            }
            <button class="edit-btn" style="margin-top:12px;" onclick="openBindBankModal()">绑定银行卡</button>
        </div>
    </div>
    <!-- svg 图标定义 -->
    <svg style="display:none;">
        <symbol id="icon-eye-open" viewBox="0 0 1024 1024">
            <path d="M512 256c-224 0-416 192-416 256s192 256 416 256 416-192 416-256-192-256-416-256zm0 448c-106 0-192-86-192-192s86-192 192-192 192 86 192 192-86 192-192 192zm0-320c-70.7 0-128 57.3-128 128s57.3 128 128 128 128-57.3 128-128-57.3-128-128-128z"/>
        </symbol>
        <symbol id="icon-eye-close" viewBox="0 0 1024 1024">
            <path d="M512 320c-106 0-192 86-192 192 0 38.4 11.2 74.2 30.1 104.2l-98.7 98.7c-8.3 8.3-8.3 21.8 0 30.1s21.8 8.3 30.1 0l98.7-98.7c30 18.9 65.8 30.1 104.2 30.1 106 0 192-86 192-192 0-38.4-11.2-74.2-30.1-104.2l98.7-98.7c8.3-8.3 8.3-21.8 0-30.1s-21.8-8.3-30.1 0l-98.7 98.7c-30-18.9-65.8-30.1-104.2-30.1z"/>
        </symbol>
    </svg>
    `;
    document.getElementById('walletContentArea').innerHTML = html;
}

// 切换支付密码可见性
function togglePayPwdVisible() {
    payPwdVisible = !payPwdVisible;
    renderWalletCard();
}

// 修改支付密码弹窗
function openEditPayPwdModal() {
    let modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content" style="max-width:400px;">
            <h3 style="margin-bottom:18px;">修改支付密码</h3>
            <div class="form-row"><label>原密码</label><input type="password" id="oldPayPwd"></div>
            <div class="form-row"><label>新密码</label><input type="password" id="newPayPwd"></div>
            <div class="form-row"><label>确认新密码</label><input type="password" id="confirmPayPwd"></div>
            <div class="modal-footer">
                <button class="edit-btn" onclick="saveEditPayPwd(this)">保存</button>
                <button class="edit-btn" style="background:#999;" onclick="this.closest('.modal').remove()">取消</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}
function saveEditPayPwd(btn) {
    let modal = btn.closest('.modal');
    let oldPwd = modal.querySelector('#oldPayPwd').value.trim();
    let newPwd = modal.querySelector('#newPayPwd').value.trim();
    let confirmPwd = modal.querySelector('#confirmPayPwd').value.trim();
    if (oldPwd !== payPassword) {
        alert('原密码错误');
        return;
    }
    if (!newPwd || newPwd.length < 6) {
        alert('新密码至少6位');
        return;
    }
    if (newPwd !== confirmPwd) {
        alert('两次输入的新密码不一致');
        return;
    }
    payPassword = newPwd;
    modal.remove();
    alert('支付密码修改成功');
    renderWalletCard();
}

// 忘记支付密码弹窗
function openForgetPayPwdModal() {
    let modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content" style="max-width:400px;">
            <h3 style="margin-bottom:18px;">重置支付密码</h3>
            <div class="form-row"><label>手机号</label><input type="text" id="forgetPayPhone" placeholder="请输入手机号"></div>
            <div class="form-row">
                <label>验证码</label>
                <input type="text" id="forgetPayCode" placeholder="请输入验证码" style="width:120px;">
                <button class="edit-btn" style="margin-left:8px;" onclick="getForgetPayCode(this)">获取验证码</button>
            </div>
            <div class="form-row"><label>新密码</label><input type="password" id="forgetNewPwd" placeholder="请输入新密码"></div>
            <div class="form-row"><label>确认新密码</label><input type="password" id="forgetConfirmPwd" placeholder="请再次输入新密码"></div>
            <div class="modal-footer">
                <button class="edit-btn" onclick="saveForgetPayPwd(this)">保存</button>
                <button class="edit-btn" style="background:#999;" onclick="this.closest('.modal').remove()">取消</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// 模拟获取验证码
function getForgetPayCode(btn) {
    btn.disabled = true;
    btn.textContent = '已发送';
    setTimeout(() => {
        btn.disabled = false;
        btn.textContent = '获取验证码';
    }, 60000);
    alert('验证码已发送到您的手机');
}

// 保存重置支付密码
function saveForgetPayPwd(btn) {
    let modal = btn.closest('.modal');
    let phone = modal.querySelector('#forgetPayPhone').value.trim();
    let code = modal.querySelector('#forgetPayCode').value.trim();
    let newPwd = modal.querySelector('#forgetNewPwd').value.trim();
    let confirmPwd = modal.querySelector('#forgetConfirmPwd').value.trim();
    if (!phone) {
        alert('请输入手机号');
        return;
    }
    if (!code) {
        alert('请输入验证码');
        return;
    }
    if (!newPwd || newPwd.length < 6) {
        alert('新密码至少6位');
        return;
    }
    if (newPwd !== confirmPwd) {
        alert('两次输入的新密码不一致');
        return;
    }
    payPassword = newPwd;
    modal.remove();
    alert('支付密码重置成功');
    renderWalletCard();
}

// 新增银行卡解绑功能
function unbindBankCard(idx) {
    if (confirm('确定要解绑该银行卡吗？')) {
        cardPack.splice(idx, 1);
        renderWalletCard();
    }
}
// 新增解绑功能
function unbindPay(type) {
    if (confirm('确定要解绑该支付方式吗？')) {
        payBind[type] = { bind: false, account: '', phone: '' };
        renderWalletCard();
    }
}

// 查看支付宝/微信详情弹窗
function showPayDetail(type) {
    let info = payBind[type];
    if (!info || !info.bind) {
        alert('未绑定账号');
        return;
    }
    let modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content" style="max-width:400px;">
            <h3 style="margin-bottom:18px;">${type === 'alipay' ? '支付宝' : '微信'}账号详情</h3>
            <div class="form-row"><label>账号：</label><span>${info.account}</span></div>
            <div class="form-row"><label>手机号：</label><span>${info.phone}</span></div>
            <div class="modal-footer">
                <button class="edit-btn" onclick="this.closest('.modal').remove()">关闭</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// 查看银行卡详情弹窗
function showBankDetail(idx) {
    let card = cardPack[idx];
    let modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content" style="max-width:400px;">
            <h3 style="margin-bottom:18px;">银行卡详情</h3>
            <div class="form-row"><label>银行全称：</label><span>${card.name}</span></div>
            <div class="form-row"><label>银行卡号：</label><span>${card.no}</span></div>
            <div class="modal-footer">
                <button class="edit-btn" onclick="this.closest('.modal').remove()">关闭</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// 绑定支付宝/微信弹窗
function openBindPayModal(type) {
    document.getElementById('bindPayModal').style.display = 'flex';
    document.getElementById('bindPayTitle').textContent = type === 'alipay' ? '绑定支付宝' : '绑定微信';
}
function closeBindPayModal() {
    document.getElementById('bindPayModal').style.display = 'none';
}
function getBindPayCode() { alert('验证码已发送'); }
function confirmBindPay() {
    let type = document.getElementById('bindPayTitle').textContent.includes('支付宝') ? 'alipay' : 'wechat';
    payBind[type] = {
        bind: true,
        account: document.getElementById('bindPayAccount').value,
        phone: document.getElementById('bindPayPhone').value
    };
    closeBindPayModal();
    renderWalletCard();
}

// 绑定银行卡弹窗
function openBindBankModal() {
    document.getElementById('bindBankModal').style.display = 'flex';
}
function closeBindBankModal() {
    document.getElementById('bindBankModal').style.display = 'none';
}
function getBindBankCode() { alert('验证码已发送'); }
function confirmBindBank() {
    cardPack.push({
        type: 'bank',
        name: document.getElementById('bindBankName').value,
        no: document.getElementById('bindBankNo').value
    });
    closeBindBankModal();
    renderWalletCard();
}

// 新增充值弹窗功能
function openRechargeModal() {
    if (!document.getElementById('rechargeModal')) {
        let modal = document.createElement('div');
        modal.id = 'rechargeModal';
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.innerHTML = `
            <div class="modal-content" style="max-width:420px;">
                <h3 style="margin-bottom:18px;">充值</h3>
                <div class="form-row">
                    <label>充值方式</label>
                    <select id="rechargeType" onchange="renderRechargeType()">
                        <option value="alipay">支付宝</option>
                        <option value="wechat">微信</option>
                        <option value="bank">银行卡</option>
                        <option value="offline">线下充值</option>
                    </select>
                </div>
                <div id="rechargeFormArea"></div>
                <div class="modal-footer">
                    <button class="edit-btn" onclick="confirmRecharge()">确认充值</button>
                    <button class="edit-btn" style="background:#999;" onclick="closeRechargeModal()">取消</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    } else {
        document.getElementById('rechargeModal').style.display = 'flex';
        renderRechargeType();
    }
    renderRechargeType();
}
function closeRechargeModal() {
    let modal = document.getElementById('rechargeModal');
    if (modal) modal.style.display = 'none';
}
function renderRechargeType() {
    let type = document.getElementById('rechargeType').value;
    let area = document.getElementById('rechargeFormArea');
    if (type === 'alipay' || type === 'wechat') {
        let bind = payBind[type];
        if (bind && bind.bind) {
            area.innerHTML = `
                <div class="form-row">
                    <label>已绑定账号</label>
                    <select id="rechargeAccountSelect">
                        <option value="${bind.account}">${bind.account}（${bind.phone}）</option>
                    </select>
                </div>
                <div class="form-row">
                    <label>充值金额</label>
                    <input type="number" id="rechargeAmount" placeholder="请输入充值金额">
                </div>
                <div class="form-row">
                    <label>支付密码</label>
                    <input type="password" id="rechargePwd" placeholder="请输入支付密码">
                </div>
                <div class="form-row">
                    <label>验证码</label>
                    <input type="text" id="rechargeCode" placeholder="请输入验证码">
                    <button class="edit-btn" onclick="getRechargeCode()">获取验证码</button>
                </div>
            `;
        } else {
            area.innerHTML = `
                <div class="form-row">
                    <label>账号</label>
                    <input type="text" id="rechargeAccount" placeholder="请输入${type === 'alipay' ? '支付宝' : '微信'}账号">
                </div>
                <div class="form-row">
                    <label>手机号</label>
                    <input type="text" id="rechargePhone" placeholder="请输入手机号">
                </div>
                <div class="form-row">
                    <label>充值金额</label>
                    <input type="number" id="rechargeAmount" placeholder="请输入充值金额">
                </div>
                <div class="form-row">
                    <label>支付密码</label>
                    <input type="password" id="rechargePwd" placeholder="请输入支付密码">
                </div>
                <div class="form-row">
                    <label>验证码</label>
                    <input type="text" id="rechargeCode" placeholder="请输入验证码">
                    <button class="edit-btn" onclick="getRechargeCode()">获取验证码</button>
                </div>
            `;
        }
    } else if (type === 'bank') {
        if (cardPack.length) {
            area.innerHTML = `
                <div class="form-row">
                    <label>已绑定银行卡</label>
                    <select id="rechargeBankSelect">
                        ${cardPack.map(card => `<option value="${card.no}">${card.name}（尾号${card.no.slice(-4)}）</option>`).join('')}
                    </select>
                </div>
                <div class="form-row">
                    <label>充值金额</label>
                    <input type="number" id="rechargeAmount" placeholder="请输入充值金额">
                </div>
                <div class="form-row">
                    <label>支付密码</label>
                    <input type="password" id="rechargePwd" placeholder="请输入银行卡支付密码">
                </div>
                <div class="form-row">
                    <label>验证码</label>
                    <input type="text" id="rechargeCode" placeholder="请输入验证码">
                    <button class="edit-btn" onclick="getRechargeCode()">获取验证码</button>
                </div>
            `;
        } else {
            area.innerHTML = `
                <div class="form-row">
                    <label>银行全称</label>
                    <input type="text" id="rechargeBankName" placeholder="请输入银行全称">
                </div>
                <div class="form-row">
                    <label>银行卡号</label>
                    <input type="text" id="rechargeBankNo" placeholder="请输入银行卡号">
                </div>
                <div class="form-row">
                    <label>充值金额</label>
                    <input type="number" id="rechargeAmount" placeholder="请输入充值金额">
                </div>
                <div class="form-row">
                    <label>支付密码</label>
                    <input type="password" id="rechargePwd" placeholder="请输入银行卡支付密码">
                </div>
                <div class="form-row">
                    <label>手机号</label>
                    <input type="text" id="rechargeBankPhone" placeholder="请输入手机号">
                </div>
                <div class="form-row">
                    <label>验证码</label>
                    <input type="text" id="rechargeCode" placeholder="请输入验证码">
                    <button class="edit-btn" onclick="getRechargeCode()">获取验证码</button>
                </div>
            `;
        }
    } else if (type === 'offline') {
        area.innerHTML = `
            <div class="form-row">
                <label>银行全称</label>
                <input type="text" id="offlineBankName" placeholder="请输入银行全称">
            </div>
            <div class="form-row">
                <label>银行卡号</label>
                <input type="text" id="offlineBankNo" placeholder="请输入银行卡号">
            </div>
            <div class="form-row">
                <label>充值金额</label>
                <input type="number" id="offlineAmount" placeholder="请输入充值金额">
            </div>
            <div class="form-row">
                <label>银行卡流水单</label>
                <input type="file" id="offlineBankImg" accept="image/*">
            </div>
        `;
    }
}
function getRechargeCode() { alert('验证码已发送'); }
function confirmRecharge() {
    alert('充值成功');
    closeRechargeModal();
}

// 钱包流水记录页面
function renderWalletRecord() {
    let html = `<div class="wallet-record-box">
        <div class="wallet-record-title">钱包流水记录</div>
        <table class="wallet-record-table">
            <thead>
                <tr>
                    <th>日期</th>
                    <th>变动金额</th>
                    <th>变动类型</th>
                    <th>支付/提现方式</th>
                    <th>变动后金额</th>
                    <th>状态</th>
                </tr>
            </thead>
            <tbody>
                ${walletRecords.map(r => `
                    <tr>
                        <td>${r.date}</td>
                        <td>${r.amount}</td>
                        <td>${r.type}</td>
                        <td>${r.method}</td>
                        <td>${r.remain}</td>
                        <td>
                            <span style="color:${
                                r.status === '成功' ? '#00b578' :
                                r.status === '审核中' ? '#1677ff' :
                                r.status === '失败' ? '#ff4d4f' : '#333'
                            };font-weight:bold;">${r.status}</span>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    </div>`;
    document.getElementById('walletContentArea').innerHTML = html;
}

// 地址管理数据示例
let addressList = [
    {
        company: '上海物流科技有限公司',
        phone: '021-88888888',
        address: '上海市浦东新区张江高科技园区888号',
        isDefault: true
    },
    {
        company: '北京分公司',
        phone: '010-66668888',
        address: '北京市朝阳区望京SOHO塔2-1001',
        isDefault: false
    }
];

// 地址管理页面渲染
function renderAddressList() {
    let html = `<div class="address-list-box">
        <div class="address-list-title">收货地址管理</div>
        ${addressList.map((item, idx) => `
            <div class="address-item${item.isDefault ? ' default' : ''}">
                <div class="address-info">
                    <div><strong>公司名称：</strong>${item.company}</div>
                    <div><strong>联系电话：</strong>${item.phone}</div>
                    <div><strong>详细地址：</strong>${item.address}</div>
                </div>
                <div class="address-actions">
                    <button class="edit-btn" onclick="editAddress(${idx})">修改</button>
                    ${!item.isDefault ? `<button class="edit-btn" onclick="setDefaultAddress(${idx})">设为默认</button>` : `<span class="default-tag">默认地址</span>`}
                </div>
            </div>
        `).join('')}
        <button class="edit-btn" style="margin-top:18px;" onclick="addAddress()">新增地址</button>
    </div>`;
    document.getElementById('tab-address').innerHTML = html;
}

// 设置为默认地址
function setDefaultAddress(idx) {
    addressList.forEach((item, i) => item.isDefault = i === idx);
    renderAddressList();
}

// 修改地址弹窗
function editAddress(idx) {
    const item = addressList[idx];
    let modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content" style="max-width:400px;">
            <h3 style="margin-bottom:18px;">修改地址</h3>
            <div class="form-row"><label>公司名称</label><input id="editCompany" value="${item.company}"></div>
            <div class="form-row"><label>联系电话</label><input id="editPhone" value="${item.phone}"></div>
            <div class="form-row"><label>详细地址</label><input id="editAddr" value="${item.address}"></div>
            <div class="modal-footer">
                <button class="edit-btn" onclick="saveEditAddress(${idx}, this)">保存</button>
                <button class="edit-btn" style="background:#999;" onclick="this.closest('.modal').remove()">取消</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}
function saveEditAddress(idx, btn) {
    let modal = btn.closest('.modal');
    addressList[idx].company = modal.querySelector('#editCompany').value.trim();
    addressList[idx].phone = modal.querySelector('#editPhone').value.trim();
    addressList[idx].address = modal.querySelector('#editAddr').value.trim();
    modal.remove();
    renderAddressList();
}

// 新增地址弹窗
function addAddress() {
    let modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.innerHTML = `
        <div class="modal-content" style="max-width:400px;">
            <h3 style="margin-bottom:18px;">新增地址</h3>
            <div class="form-row"><label>公司名称</label><input id="addCompany"></div>
            <div class="form-row"><label>联系电话</label><input id="addPhone"></div>
            <div class="form-row"><label>详细地址</label><input id="addAddr"></div>
            <div class="modal-footer">
                <button class="edit-btn" onclick="saveNewAddress(this)">保存</button>
                <button class="edit-btn" style="background:#999;" onclick="this.closest('.modal').remove()">取消</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}
function saveNewAddress(btn) {
    let modal = btn.closest('.modal');
    addressList.push({
        company: modal.querySelector('#addCompany').value.trim(),
        phone: modal.querySelector('#addPhone').value.trim(),
        address: modal.querySelector('#addAddr').value.trim(),
        isDefault: false
    });
    modal.remove();
    renderAddressList();
}

