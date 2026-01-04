{
        const num_bth = document.querySelectorAll('.num_bth');//.num_bth クラスを持つ 複数の要素を取得
        const display = document.getElementById('display');//計算過程を表示する場所 output_totalの役割は計算結果を表示
        let total = '0';//計算式を表す変数 
        let state = 'start';//最初の状態を定義　超重要 startは何も入力していないという意　stateのおかげでif文の分岐が爆発しない
        //  1)計算する前の最初の状態（start）　
        //  2)数字を入力している最中（calculation）
        //  3)「＋　÷　－　×　＝」を押した直後（calBtn）
        //  4)「＝」を教えて計算が終わった直後（finish）
        //  変数stateに、star,calculation, calBtn, finishを代入して状態を管理
        let mode = 'integer_mode'; //最初は整数入力モード
        //  変数modeに、整数入力中integer_mode、小数入力中decimal_modeを定義

        //関数updateDisplayを定義する
        function updateDisplay() {
                display.textContent = total;
        }

        // 1-9の数字ボタンを押した時
        const one_nine = document.querySelectorAll('.one_nine');//1〜9のボタンをすべて取得
        one_nine.forEach(btn => {
                btn.addEventListener('click', () => {
                        inputNumber(btn.dataset.indexId);
                });
        });
        /* one_nine.forEach(index => {//それぞれのボタンに click イベントを設定
                index.addEventListener('click', () => {
                        const value = index.dataset.indexId; // ← これ！
                        if (state === 'start') {
                                //最初：totalに打った数字を代入する
                                total = value;
                        } else if (state === 'finish') {
                                //計算後：リセット処理後に、totalに打った数字を代入する
                                reset();
                                total = value;
                        } else if (state === 'calBtn') {
                                // 👈 演算子の直後
                                total += value;

                        } else if (state === 'calculation') {
                                const lastChar = total.slice(-1);

                                if (lastChar === '0' && value === '0' && mode === 'integer_mode') {
                                        return;
                                }

                                if (lastChar === '0' && value !== '0' && mode === 'integer_mode') {
                                        total = total.slice(0, -1) + value;
                                } else {
                                        total += value;
                                }
                        }
                        state = 'calculation'//数字を入力している状態にする。
                }) //click   
        })//forEach */

        //数字入力の共通関数
        function inputNumber(value) {
                if (state === 'start' || state === 'finish') {
                        total = value;
                } else if (state === 'calBtn') {
                        total += value;
                } else {
                        const lastChar = total.slice(-1);

                        if (lastChar === '0' && value === '0' && mode === 'integer_mode') return;

                        if (lastChar === '0' && value !== '0' && mode === 'integer_mode') {
                                total = total.slice(0, -1) + value;
                        } else {
                                total += value;
                        }
                }
                state = 'calculation';
                updateDisplay();
        }


        //00専用処理
        const doubleZero = document.getElementById('double_zero');

        doubleZero.addEventListener('click', () => {
                if (state !== 'calculation') return;
                if (mode === 'decimal_mode') return;

                // 最後が演算子なら不可
                if (/[+\-*/]$/.test(total)) return;

                // 現在の数値部分を取得
                const parts = total.split(/[+\-*/]/);
                const currentNumber = parts[parts.length - 1];

                // 0 または 00 なら追加しない
                if (currentNumber === '0' || currentNumber === '00') return;

                inputNumber('00');
                /* total += '00';
                output_sub.textContent = total; */
        });

        // 「.」小数点ボタンを押した時
        const point = document.getElementById('point');
        point.addEventListener('click', () => {
                if (mode === 'decimal_mode') {
                        return;//すでに小数点があれば何もしない
                }
                if (state === "calBtn") {
                        total += '0.';
                } else if (total === '0') {
                        total = '0.';
                } else {
                        total += '.';
                }
                updateDisplay();
                state = 'calculation'//数字を入力している状態にする。
                mode = 'decimal_mode'; //小数点を1回押したら小数入力モードに変更
        }) //click  

        //「＋　÷　－　×」ボタンを押した時
        const cal = document.querySelectorAll('.cal');
        cal.forEach(btn => {
                btn.addEventListener('click', () => {
                        if (state === 'start') {
                                return;
                        } else if (state === 'calculation') {
                                total += btn.dataset.indexId;
                        } else if (state === 'finish') {
                                // ← ここを修正
                                total = display.textContent;
                                total += btn.dataset.indexId;
                        }

                        updateDisplay();
                        state = 'calBtn';
                        mode = 'integer_mode';
                });
        });


        //イコールを押した時
        const equal_btn = document.getElementById('equal_btn');
        equal_btn.addEventListener('click', () => {
                total = String(eval(total));
                updateDisplay();
                state = 'finish';
                mode = 'integer_mode';
                state = 'finish'//計算が終わった状態にする。
                mode = 'integer_mode'//整数モードに戻す
        });

        //Cボタン（リセットボタン）を押した時の処理
        const clear = document.getElementById('clear')
        clear.addEventListener('click', () => {
                reset();
        })

        //リセットを行う関数
        function reset() {
                total = '0';
                updateDisplay();
                mode = 'integer_mode'//整数モードに戻す
                state = 'start';
        }
}